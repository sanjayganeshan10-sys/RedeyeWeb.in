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

-- Optional: Insert dummy data
INSERT INTO portfolio_projects (project_name, client_name, description, main_image_url, live_site_url)
VALUES 
('Nexus CyberSec', 'Nexus Inc', 'A highly secure, fast dashboard for monitoring server anomalies with real-time analytics.', '/projects/nexus.jpg', 'https://nexus.example.com'),
('Neon AI', 'Neon Labs', 'AI-driven code generation platform with an immersive dark-mode UI and 3D visualizers.', '/projects/neon.jpg', 'https://neon.example.com'),
('Quantum Finance', 'QF Group', 'High-frequency trading interface prioritizing speed, clarity, and precision code.', '/projects/quantum.jpg', 'https://quantumfinance.example.com')
ON CONFLICT DO NOTHING;
