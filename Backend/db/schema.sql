CREATE TABLE admin(
    id SERIAL PRIMARY KEY,
    username VARCHAR(255) NOT NULL,
    password VARCHAR(255) NOT NULL
);

CREATE TABLE mod (
    id SERIAL PRIMARY KEY,
    file VARCHAR(255) NOT NULL,
    img VARCHAR(255) NOT NULL,
    link_video VARCHAR(255) NOT NULL,

    name VARCHAR(255) NOT NULL,
    tipe VARCHAR(255) NOT NULL,
    tag VARCHAR(255) NOT NULL,
    version VARCHAR(255) NOT NULL,
    format VARCHAR(255) NOT NULL,
    engine VARCHAR(255) NOT NULL,   
    size VARCHAR(255) NOT NULL,

    resume TEXT,
    description TEXT NOT NULL,
    requirements TEXT NOT NULL,

    
    
    
    

    created_at TIMESTAMPTZ DEFAULT now(),

    admin_id INTEGER REFERENCES admin(id) ON DELETE CASCADE
);


