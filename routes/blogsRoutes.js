const express = require("express");
const { getAllBlogs, createBlogs } = require("../controller/blogsController");
const multer = require("multer");
const router = express.Router();
const multerjs = require("../middleware/multer");
const upload = require("../middleware/multer");

// const storage = multer.memoryStorage({
//   destination: function (req, file, cb) {
//     cb(null, "uploads/");
//   },
//   filename: function (req, file, cb) {
//     const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
//     cb(null, file.originalname + "-" + uniqueSuffix);
//   },
// });

// const upload = multer({ storage: storage });

// const upload = multer({dest:'uploads/'})

router.route("/blogs").get(getAllBlogs);
router
  .route("/blogs/create")
  .post(upload.array("featuredImage", 12), createBlogs);

module.exports = router;
