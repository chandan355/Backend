import { MongoClient } from "mongodb";
const dbConnectionUrl='mongodb://127.0.0.1:27017'

let client = new MongoClient(dbConnectionUrl);

const dbConnection=async()=>
{
await client.connect();
let db=client.db("chandan")
return db;
}

export default dbConnection