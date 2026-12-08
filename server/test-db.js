require("dotenv").config({ quiet: true });
const db = require("./config/db");

async function main() {
  try {
    await db.query("SELECT 1");
    console.log("PostgreSQL connection verified.");
  } catch (error) {
    console.error("PostgreSQL connection failed:", error.code || error.message);
    process.exitCode = 1;
  } finally {
    await db.end();
  }
}

void main();
