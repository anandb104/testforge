const {Client}=require("pg");
require("dotenv").config();
async function main(){
    console.log("seeding");
    const client=new Client({
        connectionString:process.env.DATABASE_URL,
        ssl: process.env.DB_SSL === "true"
        ? { rejectUnauthorized: false }
        : false
    }
    )
}