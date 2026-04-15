
const express = require("express");
const mongoose = require("mongoose");
const Test = require("./src/models/Test");
const app = express();
const PORT = 3000;

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error(err,"in mongo connection"));

app.get("/", (req, res) => {
  res.send("Hello from Node + Docker + Mongo 🚀 with updated message salim");
});
app.post("/test", async (req, res) => {
  const doc = await Test.create({ name: "Hello Mongo" });
  res.json(doc);
});

app.get("/get-test", async (req, res) => {
  const data = await Test.find();
  res.json(data);
});
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
