const express = require("express");
const app = express();

app.use(express.json());

const cors = require("cors");

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);

const blogs = require("./routes/blogsRoutes");
app.use("/api/v1",blogs);
const contact = require("./routes/contactRoutes");
app.use("/api/v1",contact);

module.exports = app;