const app = require("./app");
const dotenv = require("dotenv");
const connectToDb = require("./db/db");
const cloudinary = require("cloudinary");

dotenv.config({ path: "./config/config.env" });

// Connect DB
connectToDb();

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  // secure_distribution: "mydomain.com",
  // upload_prefix: "https://api-eu.cloudinary.com",
});

// Start server
const PORT = process.env.PORT || 6000;
app.listen(PORT, () => {
  console.log("🚀 App is listening at port " + PORT);
});
