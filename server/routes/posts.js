import express from "express";
import db from "../db/connection.js";
import { ObjectId } from "mongodb";

const router = express.Router();

router.get("/", async (req, res) => {
  const data = await db
    .collection("japanese-cars")
    .find({})
    .sort({ date: -1 })
    .limit(5)
    .toArray();
  res.send(data).status(200).end();
});

router.post("/add", async (req, res) => {
  //upsert can possibly be used to overwrite existing entries, check mongodb docs for usage and details.
  const { modelCode, engine } = req.body;
  const newPost = req.body;
  newPost.date = Date.now();

  const existingCar = await db.collection("japanese-cars").findOne({ modelCode });
  if (existingCar) {
    const existingEngine = existingCar.engine.some((e) => e.engineCode === engine.engineCode);
    if (existingEngine) {
      return res.status(400).json({ "Message": "Car engine already exists" });
    }
    await db.collection("japanese-cars").updateOne({ modelCode }, { $push: { engine } });
    return res.status(201).json({ "Message": "Added new engine" });
  }
  const result = await db.collection("japanese-cars").insertOne(newPost);
  res.status(201).send(result);
});

router.get("/search", async (req, res) => {
  const { query } = req.query;
  console.log("Search query:", query);
  if (!query) {
    return res.status(400).json({ message: "Query parameter is required" });
  }
  try {
    const data = await db
      .collection("japanese-cars")
      .find({
        $or: [
          { model: { $regex: query, $options: "i" } },
          { maker: { $regex: query, $options: "i" } },
        ],
      })
      .toArray();
    console.log("Search results count:", data.length);
    res.status(200).json(data);
  } catch (error) {
    console.error("Search error:", error);
    res.status(500).json({ message: "Error searching posts", error: error.message });
  }
});

router.get("/:brandId", async (req, res) => {
  const maker = req.params.brandId;
  const data = await db
    .collection("japanese-cars")
    .find({ maker: maker })
    .sort({ model: 1 })
    .toArray();
  res.send(data).status(200);
});

router.get("/:brandId/:modelId", async (req, res) => {
  const maker = req.params.brandId;
  const model = req.params.modelId;
  const data = await db
    .collection("japanese-cars")
    .findOne({ maker: maker, model: model });
  res.send(data).status(200);
});

// router.get("/:brandId/:modelId/:engineCode", async (req, res) => {
//   const engine = req.params.engineCode;
//   const data = await db
//     .collection("japanese-cars")
//     .findOne({ engine: { $elemMatch: { engineCode: engine } } });
//   res.send(data).status(200);
// });

router.put("/:id", async (req, res) => {
  try {
    const id = new ObjectId(req.params.id);
    const options = { upsert: false };
    const update = { $set: req.body };
    // Remove _id from update body if present to avoid immutable field error
    delete update.$set._id;

    const response = await db
      .collection("japanese-cars")
      .updateOne({ _id: id }, update, options);

    res.status(200).send(response);
  } catch (error) {
    res.status(500).send({ message: "Error updating post", error: error.message });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const id = new ObjectId(req.params.id);
    const response = await db
      .collection("japanese-cars")
      .deleteOne({ _id: id });

    res.status(200).send(response);
  } catch (error) {
    res.status(500).send({ message: "Error deleting post", error: error.message });
  }
});

export default router;
