const Document = require("../models/documentModel");

// Add a new document
exports.addDocument = async (req, res) => {
    try {
        const document = new Document(req.body);
        await document.save();

        res.status(201).json({
            message: "Document added successfully",
            document
        });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// Get all documents
exports.getDocuments = async (req, res) => {
    try {
        const documents = await Document.find();
        res.status(200).json(documents);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Update a document
exports.updateDocument = async (req, res) => {
    try {
        const document = await Document.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!document) {
            return res.status(404).json({ message: "Document not found" });
        }

        res.status(200).json({
            message: "Document updated successfully",
            document
        });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// Delete a document
exports.deleteDocument = async (req, res) => {
    try {
        const document = await Document.findByIdAndDelete(req.params.id);

        if (!document) {
            return res.status(404).json({ message: "Document not found" });
        }

        res.status(200).json({
            message: "Document deleted successfully"
        });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};