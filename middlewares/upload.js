const multer = require("multer");
const path = require("path");

// Configure storage
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.join(__dirname, "..", "/uploads"));
  },
  filename: function (req, file, cb) {
    // e.g., movieImg-1697600000000.jpg
    cb(null, file.fieldname + "-" + Date.now() + path.extname(file.originalname));
  }
});

// Single file upload with fieldname "movieImg"
const upload = multer({ storage: storage }).single("movieImg");

module.exports = { upload };
