import { sql } from "../configs/connectDB.js";

/**
 * @name createUserTable
 * @description Creates the Users table in the database if it doesn't already exist
 */
const createUserTable = async () => {
  try {
    const result = await sql`CREATE TABLE Users (
        id SERIAL PRIMARY KEY,
        username VARCHAR(50) NOT NULL UNIQUE,
        name VARCHAR(100) NOT NULL,
        email VARCHAR(100) NOT NULL,
        password VARCHAR(100) NOT NULL,
        created_at TIMESTAMP DEFAULT NOW(),
        CONSTRAINT chk_username CHECK (username ~ '^[a-zA-Z_][a-zA-Z0-9_]*$')
        );`;
    console.log("User table Created Successfully");
  } catch (error) {
    if (error.code === "42P07") {
      throw new Error("User table already exists");
    } else {
      throw new Error(`Error creating User table: ${error.message}`);
    }
  }
};

export default createUserTable;
