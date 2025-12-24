
import { getDB } from "../lib/mongo.js";
import { ObjectId } from "mongodb";

export default async function handler(req, res) {
  const db = await getDB();

  if (req.method === "POST") {
    const result = await db.collection("toys").insertOne({
      ...req.body,
      createdAt: new Date()
    });
    return res.json({ id: result.insertedId });
  }

  if (req.method === "GET") {
    const toy = await db.collection("toys")
      .findOne({ _id: new ObjectId(req.query.id) });
    return res.json(toy);
  }
}
