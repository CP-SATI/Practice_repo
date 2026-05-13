const express = require("express");
const multer = require("multer");
const path = require("path");

const app = express();


// Storage configuration
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, "uploads/");
    },

    filename: function (req, file, cb) {
        const uniqueName = Date.now() + path.extname(file.originalname);
        cb(null, uniqueName);
    }
});


// File filter
const fileFilter = (req, file, cb) => {

    const allowedTypes = /jpeg|jpg|png|pdf/;

    const extname = allowedTypes.test(
        path.extname(file.originalname).toLowerCase()
    );

    const mimetype = allowedTypes.test(file.mimetype);

    if (extname && mimetype) {
        return cb(null, true);
    } else {
        cb("Only Images and PDFs allowed");
    }
};


// Upload middleware
const upload = multer({
    storage: storage,
    limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
    fileFilter: fileFilter
});


// Serve static files
app.use(express.static("public"));


// Upload route
app.post("/upload", upload.single("myfile"), (req, res) => {

    if (!req.file) {
        return res.send("No file uploaded");
    }

    res.send(`
        <h2>File Uploaded Successfully</h2>
        <p>Filename: ${req.file.filename}</p>
    `);
});


// Start server
app.listen(3000, () => {
    console.log("Server running on port 3000");
});
