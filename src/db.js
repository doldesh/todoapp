import { DatabaseSync } from "node:sqlite";
// const db = new DatabaseSync(":memory:");
const db = new DatabaseSync("database.db"); // persists to disk

// Execute SQL statement from strings
// db.exec(`
//     CREATE TABLE users (
//     id INTEGER PRIMARY KEY AUTOINCREMENT,
//     username TEXT UNIQUE,
//     password TEXT
//     )
// `);

// db.exec(`
//     CREATE TABLE todos (
//     id INTEGER PRIMARY KEY AUTOINCREMENT,
//     user_id INTEGER,
//     task TEXT,
//     completed BOOLEAN DEFAULT 0,
//     FOREIGN KEY(user_id) REFERENCES users(id)
//     )
// `);

db.exec(`
    CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE,
    password TEXT
    )
`);

db.exec(`
    CREATE TABLE IF NOT EXISTS todos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    task TEXT,
    completed BOOLEAN DEFAULT 0,
    FOREIGN KEY(user_id) REFERENCES users(id)
    )
`);

export default db;
