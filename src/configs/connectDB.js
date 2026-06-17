import { neon } from "@neondatabase/serverless";

// Connect to the database using the connection string from the environment variable
const sql = neon(process.env.DATABASE_URL);

// Function to connect to the database and log the connection status
const connectDB = async () => {
  try {
    const data = await sql`SELECT NOW()`;
    if (data) {
      console.log("Connected to DB");
    }
  } catch (error) {
    console.error("Error connecting to DB:", error);
    throw new Error("Failed to connect to the database");
  }
};

export { sql, connectDB };
