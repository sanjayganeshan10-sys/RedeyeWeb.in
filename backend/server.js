require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');
const path = require('path');
const app = express();
const port = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// PostgreSQL configuration
// If DATABASE_URL is provided, it uses that. Otherwise, it uses individual env vars.
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

pool.on('error', (err, client) => {
  console.error('Unexpected error on idle client (PostgreSQL connection failed)', err.message);
  // Do not exit, keep server running to return 500s or fallback
});

// Create tables if they don't exist (Simple migration)
const initDb = async () => {
  try {
    const res = await pool.query(`
      CREATE TABLE IF NOT EXISTS portfolio_projects (
          id SERIAL PRIMARY KEY,
          project_name VARCHAR(255) NOT NULL,
          client_name VARCHAR(255),
          description TEXT,
          main_image_url VARCHAR(255),
          live_site_url VARCHAR(255),
          created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
      );

      CREATE TABLE IF NOT EXISTS contact_leads (
          id SERIAL PRIMARY KEY,
          name VARCHAR(255) NOT NULL,
          email VARCHAR(255) NOT NULL,
          message TEXT NOT NULL,
          status VARCHAR(50) DEFAULT 'new',
          created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
      );
    `);
    console.log("Database initialized");
  } catch (err) {
    if (err.code === 'ECONNREFUSED' || err.code === '28P01' || err.code === '3D000') {
        console.warn('Could not connect to database. Make sure PostgreSQL is running and DATABASE_URL is set in .env');
    } else {
        console.error("Error initializing db:", err);
    }
  }
};
initDb();

app.get('/api/projects', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM portfolio_projects ORDER BY created_at DESC');
    res.json(result.rows);
  } catch (error) {
    console.warn('DB Error fetching projects, returning mock data:', error.message);
    // Fallback to mock data if DB is unavailable
    res.json([
      { id: 1, project_name: 'Nexus CyberSec', client_name: 'Nexus Inc', description: 'A highly secure, fast dashboard for monitoring server anomalies with real-time analytics.', main_image_url: '/projects/nexus.jpg', live_site_url: '#' },
      { id: 2, project_name: 'Neon AI', client_name: 'Neon Labs', description: 'AI-driven code generation platform with an immersive dark-mode UI and 3D visualizers.', main_image_url: '/projects/neon.jpg', live_site_url: '#' },
      { id: 3, project_name: 'Quantum Finance', client_name: 'QF Group', description: 'High-frequency trading interface prioritizing speed, clarity, and precision code.', main_image_url: '/projects/quantum.jpg', live_site_url: '#' }
    ]);
  }
});

app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, message } = req.body;
    
    // Simple validation
    if (!name || !email || !message) {
      return res.status(400).json({ error: 'Name, email, and message are required' });
    }

    let lead = { name, email, message, id: Date.now() };

    try {
      const result = await pool.query(
        'INSERT INTO contact_leads (name, email, message) VALUES ($1, $2, $3) RETURNING *',
        [name, email, message]
      );
      lead = result.rows[0];
    } catch (dbError) {
      console.warn('DB Error saving lead, continuing with mock response:', dbError.message);
    }

    // Mock Email Notification
    console.log(`[EMAIL MOCK] New lead received from ${name} (${email}): ${message}`);

    res.status(201).json({ success: true, lead });
  } catch (error) {
    console.error('Error in contact endpoint:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'RedEyeWeb API is running' });
});

// Serve frontend static files
app.use(express.static(path.join(__dirname, '../frontend/out')));

// Catch-all route to serve the Next.js app for any non-API routes
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/out/index.html'));
});

app.listen(port, '0.0.0.0', () => {
  console.log(`Server is running on port ${port} and accessible over local network`);
});
