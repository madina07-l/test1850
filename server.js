const express = require("express");
const mongoose = require("mongoose");
const Citizen = require("./models/Citizen");

const app = express();

app.use(express.json());

mongoose
  .connect("mongodb+srv://rose0are009rose20_db_user:GaD3ACeRTVcRh4J5@cluster0.0febykp.mongodb.net/")
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log(err));

let port = 3005;

app.listen(port, () => {
  console.log("Project 3005 portda run boldi");
});

app.post("/citizen", async (req, res) => {
  try {
    const citizen = await Citizen.create(req.body);
    res.status(201).json(citizen);
  } catch (err) {
    res.status(400).json({
      message: err.message,
    });
  }
});

app.get("/citizen", async (req, res) => {
  try {
    const citizens = await Citizen.find();

    res.status(200).json(citizens);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
});