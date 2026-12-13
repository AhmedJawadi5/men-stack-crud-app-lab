//The packages
const dotenv = require("dotenv");
dotenv.config();
const express = require("express");
const mongoose = require("mongoose");
const methodOverride = require("method-override");
const morgan = require("morgan");

//The models
const Car = require("./models/car.js");


//Calling or Using the packages
const app = express();

//Connecting to MongoDB
mongoose.connect(process.env.MONGODB_URI).catch((error) => {
    console.log("MongoDB connection error:", error.message);
});

mongoose.connection.on("connected", () => {
    console.log("Connected to MongoDB " + mongoose.connection.name);
});

app.use(morgan("dev"));
app.use(express.urlencoded({ extended: false }));

app.use(methodOverride("_method"));

app.use(express.static("public"));


//---------------Routes
//Home
app.get("/", (req,res) => {
    res.render("home.ejs");
});


//New
app.get("/cars/new", (req,res) => {
    res.render("cars/new.ejs");
});


//Create
app.post("/cars", async (req,res) => {
    if (req.body.isElectric === "on") {
        req.body.isElectric = true;
    } else {
        req.body.isElectric = false;
    }

    const createdCar = await Car.create(req.body);
    console.log(createdCar);
    res.redirect("/cars");
});


//Index
app.get("/cars", async (req,res) => {
    const allCars = await Car.find({});
    res.render("cars/index.ejs", {
        cars: allCars,
    });
});


//Show
app.get("/cars/:carId", async (req,res) => {
    const foundCar = await Car.findById(req.params.carId);
    res.render("cars/show.ejs", {
        car: foundCar,
    });
});


//Delete
app.delete("/cars/:carId", async (req,res) => {
    await Car.findByIdAndDelete(req.params.carId);
    res.redirect("/cars");
});


//Edit
app.get("/cars/:carId/edit", async (req,res) => {
    const foundCar = await Car.findById(req.params.carId);
    res.render("cars/edit.ejs", {
        car: foundCar,
    });
});


//Update
app.put("/cars/:carId", async (req,res) => {
    if (req.body.isElectric === "on") {
        req.body.isElectric = true;
    } else {
        req.body.isElectric = false;
    }

    await Car.findByIdAndUpdate(req.params.carId, req.body);
    res.redirect("/cars/" + req.params.carId);
});



//Listening on port 3000
app.listen("3000", () => {
    console.log("Listening on port 3000");
});