const mongoose = require("mongoose");

const carSchema = new mongoose.Schema({
    name: { type: String, required: true },
    brand: String,
    year: Number,
    image: String,
    isElectric: Boolean,
});

const Car = mongoose.model("Car", carSchema);

module.exports = Car;