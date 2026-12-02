// import express from "express";
// import db from "../db/connection.js";
// import { ObjectId } from "mongodb";

// const router = express.Router();

// router.get("/", async (req, res) => {
//   const data = await db
//     .collection("japanese-cars")
//     .find({})
//     .sort({ date: -1 })
//     .limit(5)
//     .toArray();
//   res.send(data).status(200).end();
// });

// router.post("/add", async (req, res) => {
//   //upsert can possibly be used to overwrite existing entries, check mongodb docs for usage and details.
//   const { modelCode, engine } = req.body;
//   const newPost = req.body;
//   newPost.date = Date.now();

//   const existingCar = await db.collection("japanese-cars").findOne({ modelCode });
//   if (existingCar) {
//     const existingEngine = existingCar.engine.some((e) => e.engineCode === engine.engineCode);
//     if (existingEngine) {
//       return res.status(400).json({ "Message": "Car engine already exists" });
//     }
//     await db.collection("japanese-cars").updateOne({ modelCode }, { $push: { engine } });
//     return res.status(201).json({ "Message": "Added new engine" });
//   }
//   const result = await db.collection("japanese-cars").insertOne(newPost);
//   res.status(201).send(result);
// });

// router.get("/search", async (req, res) => {
//   const { query } = req.query;
//   console.log("Search query:", query);
//   if (!query) {
//     return res.status(400).json({ message: "Query parameter is required" });
//   }
//   try {
//     const data = await db
//       .collection("japanese-cars")
//       .find({
//         $or: [
//           { model: { $regex: query, $options: "i" } },
//           { maker: { $regex: query, $options: "i" } },
//         ],
//       })
//       .toArray();
//     console.log("Search results count:", data.length);
//     res.status(200).json(data);
//   } catch (error) {
//     console.error("Search error:", error);
//     res.status(500).json({ message: "Error searching posts", error: error.message });
//   }
// });

// router.get("/:brandId", async (req, res) => {
//   const maker = req.params.brandId;
//   const data = await db
//     .collection("japanese-cars")
//     .find({ maker: maker })
//     .sort({ model: 1 })
//     .toArray();
//   res.send(data).status(200);
// });

// router.get("/:brandId/:modelId", async (req, res) => {
//   const maker = req.params.brandId;
//   const model = req.params.modelId;
//   const data = await db
//     .collection("japanese-cars")
//     .findOne({ maker: maker, model: model });
//   res.send(data).status(200);
// });

// // router.get("/:brandId/:modelId/:engineCode", async (req, res) => {
// //   const engine = req.params.engineCode;
// //   const data = await db
// //     .collection("japanese-cars")
// //     .findOne({ engine: { $elemMatch: { engineCode: engine } } });
// //   res.send(data).status(200);
// // });

// router.put("/:id", async (req, res) => {
//   try {
//     const id = new ObjectId(req.params.id);
//     const options = { upsert: false };
//     const update = { $set: req.body };
//     // Remove _id from update body if present to avoid immutable field error
//     delete update.$set._id;

//     const response = await db
//       .collection("japanese-cars")
//       .updateOne({ _id: id }, update, options);

//     res.status(200).send(response);
//   } catch (error) {
//     res.status(500).send({ message: "Error updating post", error: error.message });
//   }
// });

// router.delete("/:id", async (req, res) => {
//   try {
//     const id = new ObjectId(req.params.id);
//     const response = await db
//       .collection("japanese-cars")
//       .deleteOne({ _id: id });

//     res.status(200).send(response);
//   } catch (error) {
//     res.status(500).send({ message: "Error deleting post", error: error.message });
//   }
// });

// export default router;
import express from "express";
import { query } from "../db/index.js";

const router = express.Router();

// 1. GET 5 most recent cars with manufacturer and engine details
router.get("/", async (req, res, next) => {
  try {
    const { rows } = await query(
      `SELECT 
         c.id, 
         c.model_name, 
         c.model_code, 
         c.created_at, 
         m.name AS manufacturer_name,
         COALESCE(json_agg(e.*) FILTER (WHERE e.id IS NOT NULL), '[]') AS engines
       FROM cars c
       JOIN manufacturers m ON c.manufacturer_id = m.id
       LEFT JOIN engines e ON c.id = e.car_id
       GROUP BY c.id, m.name
       ORDER BY c.created_at DESC
       LIMIT 5`,
    );
    res.status(200).json(rows);
  } catch (err) {
    next(err);
  }
});

// 2. POST Add/Update Car and Engine
router.post("/add", async (req, res, next) => {
  const { manufacturerName, modelName, modelCode, engine } = req.body;

  try {
    // Step A: Find or create the Manufacturer
    let mfgResult = await query(
      "SELECT id FROM manufacturers WHERE name ILIKE $1",
      [manufacturerName],
    );
    let manufacturerId = mfgResult.rows[0]?.id;

    if (!manufacturerId) {
      const newMfg = await query(
        "INSERT INTO manufacturers (name) VALUES ($1) RETURNING id",
        [manufacturerName],
      );
      manufacturerId = newMfg.rows[0].id;
    }

    // Step B: Find or create the Car
    let carResult = await query("SELECT id FROM cars WHERE model_code = $1", [
      modelCode,
    ]);
    let carId = carResult.rows[0]?.id;

    if (!carId) {
      const newCar = await query(
        `INSERT INTO cars (model_name, model_code, manufacturer_id) 
         VALUES ($1, $2, $3) RETURNING id`,
        [modelName, modelCode, manufacturerId],
      );
      carId = newCar.rows[0].id;
    }

    // Step C: Check if engine code already exists for this car
    const existingEngine = await query(
      "SELECT id FROM engines WHERE car_id = $1 AND engine_code = $2",
      [carId, engine.engine_code],
    );

    if (existingEngine.rows.length > 0) {
      return res.status(400).json({ message: "Car engine already exists" });
    }

    // Step D: Insert Engine linked to car_id
    await query(
      `INSERT INTO engines 
         (car_id, engine_code, displacement, horsepower, torque, cylinders, configuration) 
       VALUES ($1, $2, $3, $4, $5, $6, $7)`,
      [
        carId,
        engine.engine_code,
        engine.displacement,
        engine.horsepower,
        engine.torque,
        engine.cylinders,
        engine.configuration,
      ],
    );

    res.status(201).json({ message: "Added engine successfully", carId });
  } catch (err) {
    next(err);
  }
});

// 3. GET Search cars by model_name or manufacturer name
router.get("/search", async (req, res, next) => {
  const { query: searchQuery } = req.query;

  if (!searchQuery) {
    return res.status(400).json({ message: "Query parameter is required" });
  }

  try {
    const { rows } = await query(
      `SELECT c.id, c.model_name, c.model_code, m.name AS manufacturer_name 
       FROM cars c
       JOIN manufacturers m ON c.manufacturer_id = m.id
       WHERE c.model_name ILIKE $1 OR m.name ILIKE $1
       ORDER BY c.model_name ASC`,
      [`%${searchQuery}%`],
    );

    res.status(200).json(rows);
  } catch (err) {
    next(err);
  }
});

// 4. GET Cars by Manufacturer Name
router.get("/:brandId", async (req, res, next) => {
  try {
    const { rows } = await query(
      `SELECT c.*, m.name AS manufacturer_name 
       FROM cars c
       JOIN manufacturers m ON c.manufacturer_id = m.id
       WHERE m.name ILIKE $1 
       ORDER BY c.model_name ASC`,
      [req.params.brandId],
    );
    res.status(200).json(rows);
  } catch (err) {
    next(err);
  }
});

// 5. GET Specific Car by Manufacturer & Model Name
router.get("/:brandId/:modelId", async (req, res, next) => {
  try {
    const { rows } = await query(
      `SELECT 
         c.id, 
         c.model_name, 
         c.model_code, 
         m.name AS manufacturer_name,
         COALESCE(json_agg(e.*) FILTER (WHERE e.id IS NOT NULL), '[]') AS engines
       FROM cars c
       JOIN manufacturers m ON c.manufacturer_id = m.id
       LEFT JOIN engines e ON c.id = e.car_id
       WHERE m.name ILIKE $1 AND c.model_name ILIKE $2
       GROUP BY c.id, m.name`,
      [req.params.brandId, req.params.modelId],
    );

    if (rows.length === 0) {
      return res.status(404).json({ message: "Car not found" });
    }

    res.status(200).json(rows[0]);
  } catch (err) {
    next(err);
  }
});

// 6. PUT Update Car Details
router.put("/:id", async (req, res, next) => {
  const { model_name, model_code, manufacturer_id } = req.body;

  try {
    const { rows } = await query(
      `UPDATE cars 
       SET model_name = COALESCE($1, model_name), 
           model_code = COALESCE($2, model_code), 
           manufacturer_id = COALESCE($3, manufacturer_id)
       WHERE id = $4 
       RETURNING *`,
      [model_name, model_code, manufacturer_id, req.params.id],
    );

    if (rows.length === 0) {
      return res.status(404).json({ message: "Car not found" });
    }

    res.status(200).json({ message: "Updated successfully", data: rows[0] });
  } catch (err) {
    next(err);
  }
});

// 7. DELETE Car (Cascades deletion if foreign key is set up with ON DELETE CASCADE)
router.delete("/:id", async (req, res, next) => {
  try {
    const result = await query("DELETE FROM cars WHERE id = $1 RETURNING id", [
      req.params.id,
    ]);

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Car not found" });
    }

    res.status(200).json({ message: "Car deleted successfully" });
  } catch (err) {
    next(err);
  }
});

export default router;
