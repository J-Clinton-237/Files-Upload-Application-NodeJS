PRAGMA foreign_keys = ON;

CREATE TABLE IFNOTEXISTS users (
    user_id NUMBER PRIMARY KEY,
    user_email TEXT NOT NULL UNIQUE,
    user_password TEXT NOT NULL, 
    user_name TEXT NOT NULL
);

CREATE TABLE IFNOTEXISTS files (
    file_id NUMBER PRIMARY KEY,
    stored_name TEXT NOT NULL UNIQUE,
    original_name TEXT NOT NULL,
    mime_type TEXT NOT NULL,
    file_path TEXT NOT NULL,
    size_bytes INTEGER NOT NULL,
    created_at INTEGER NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);