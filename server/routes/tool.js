import express from "express";

// This will help us connect to the database
import db from "../db/connection.js";

// This converts the id from string to ObjectId for the _id.
import { ObjectId } from "mongodb";

// router is an instance of the express router.
// We use it to define our routes.
// The router will be added as a middleware and will take control of requests starting with path /tool
const router = express.Router();

/**
 * GET /tool - Retrieve All Tools
 *
 * Fetches the complete list of all tools from the database.
 * Used by both guest and admin views to display tool inventory.
 *
 * @route GET /tool
 * @returns {Array} Array of all tool objects in the database
 * @status 200 - Successfully retrieved tools
 */
router.get("/", async (req, res) => {
  // req - request; information about the HTTP request made by the client
  // res - response; infromation sent back to the client
  console.log("Getting a list of all tools");
  let collection = await db.collection("Tool_data");
  let results = await collection.find({}).toArray(); // Find all and put them in an array
  res.send(results).status(200);
});

/**
 * GET /tool/:id - Retrieve Single Tool by ID
 *
 * Fetches a specific tool using its unique identifier.
 * Used for editing tools or viewing detailed information.
 *
 * @route GET /tool/:id
 * @param {string} id - Tool's unique identifier (MongoDB ObjectId)
 * @returns {Object} Single tool object
 * @status 200 - Tool found and returned
 * @status 404 - Tool not found
 */
router.get("/:id", async (req, res) => {
  console.log("Getting tool by id");
  let collection = await db.collection("Tool_data");
  let query = { _id: new ObjectId(req.params.id) };
  let result = await collection.findOne(query);

  if (!result) res.send("Not found").status(404);
  else res.send(result).status(200);
});

/**
 * POST /tool - Create New Tool
 *
 * Adds a new tool to the inventory database.
 * Used by admins to expand the tool collection.
 *
 * @route POST /tool
 * @body {Object} Tool data including name, type, calibration date, etc.
 * @returns {Object} The newly created tool object
 * @status 201 - Tool successfully created
 * @status 500 - Server error during creation
 */
router.post("/", async (req, res) => {
  console.log("Creating a new tool");
  try {
    let newDocument = {
      requested: req.body.requested,
      req_date: req.body.req_date,
      approved: req.body.approved,
      tool_name: req.body.tool_name,
      tool_type: req.body.tool_type,
      availability: req.body.availability,
      first_name: req.body.first_name,
      last_name: req.body.last_name,
      email: req.body.email,
      pickup_date: req.body.pickup_date,
      return_date: req.body.return_date,
      last_calibration_date: req.body.last_calibration_date,
    };
    let collection = await db.collection("Tool_data");
    let result = await collection.insertOne(newDocument);

    // Get the created document to return it
    const createdDoc = await collection.findOne({ _id: result.insertedId });
    res.status(201).json(createdDoc);
  } catch (err) {
    console.error(err);
    res.status(500).send("Error adding tool");
  }
});

/**
 * PATCH /tool/:id - Update Existing Tool
 *
 * Modifies an existing tool's information in the database.
 * Used for:
 * - Updating tool details (name, type, calibration date)
 * - Processing tool requests (setting requested, approved, availability)
 * - Updating user information for requests
 *
 * @route PATCH /tool/:id
 * @param {string} id - Tool's unique identifier
 * @body {Object} Fields to update (only allowed fields are processed)
 * @returns {Object} Updated tool object
 * @status 200 - Tool successfully updated
 * @status 400 - Invalid ID format
 * @status 500 - Server error during update
 */
router.patch("/:id", async (req, res) => {
  console.log("Updating a tool by ID");
  try {
    const id = req.params.id;

    // Validate that the ID is a valid MongoDB ObjectId format
    if (!ObjectId.isValid(id)) {
      return res.status(400).json({ error: "Invalid id" });
    }

    const query = { _id: new ObjectId(req.params.id) };

    // Security: Only allow specific fields to be updated
    // This prevents malicious users from modifying unauthorized fields
    const ALLOWED = [
      "requested",
      "req_date",
      "approved",
      "tool_name",
      "tool_type",
      "availability",
      "first_name",
      "last_name",
      "email",
      "pickup_date",
      "return_date",
      "last_calibration_date",
    ];

    // Build $set only from fields that are present in the payload
    // This ensures we only update fields that were actually sent
    const set = Object.entries(req.body)
      .filter(([k, v]) => ALLOWED.includes(k) && v !== undefined) // ignore missing / undefined
      .reduce((acc, [k, v]) => {
        acc[k] = v === null ? "" : v; // never store nulls
        return acc;
      }, {});

    if (Object.keys(set).length === 0) {
      return res.status(400).send("No valid fields to update.");
    }

    const updates = {
      $set: set,
      $currentDate: { updatedAt: true }, //optional audit field
    };

    const collection = await db.collection("Tool_data");
    const result = await collection.updateOne(query, updates);

    if (result.matchedCount === 0)
      return res.status(400).send("Tool not found");
    const updatedDoc = await collection.findOne(query);
    res.status(200).send(updatedDoc);
  } catch (err) {
    console.error(err);
    res.status(500).send("Error updating tool");
  }
});

// This section will help you delete a tool
router.delete("/:id", async (req, res) => {
  console.log("Deleting a tool by id");
  try {
    const query = { _id: new ObjectId(req.params.id) };

    const collection = db.collection("Tool_data");
    let result = await collection.deleteOne(query);

    res.send(result).status(200);
  } catch (err) {
    console.error(err);
    res.status(500).send("Error deleting tool");
  }
});

export default router;
