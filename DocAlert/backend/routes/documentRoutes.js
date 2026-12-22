const express = require("express");
const router = express.Router();

const {
    addDocument,
    getDocuments,
    updateDocument,
    deleteDocument
} = require("../controllers/documentController");

// Add a document
router.post("/", addDocument);

// Get all documents
router.get("/", getDocuments);

// Update a document by ID
router.put("/:id", updateDocument);

// Delete a document by ID
router.delete("/:id", deleteDocument);

module.exports = router;