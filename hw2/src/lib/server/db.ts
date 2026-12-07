import { MongoClient} from 'mongodb';
import { MONGODB_URI } from '$app/env/private';
import { attachDatabasePool } from "@vercel/functions";

export const client = new MongoClient(MONGODB_URI);
attachDatabasePool(client); 
export const db = client.db('hw2todo');