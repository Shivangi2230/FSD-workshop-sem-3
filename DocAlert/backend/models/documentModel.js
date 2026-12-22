const mongoose = require("mongoose");

const documentSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },

    category: {
        type: String,
        required: true
    },

    issueDate: {
        type: Date,
        required: true
    },

    expiryDate: {
        type: Date,
        required: true
    }
});

const Document = mongoose.model("Document", documentSchema);

module.exports = Document;