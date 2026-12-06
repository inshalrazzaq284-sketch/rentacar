
const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema(
    {
        carId: {
            type: Number,
            required: true
        },

        carName: {
            type: String,
            required: true
        },

        customerName: {
            type: String,
            required: true
        },

        customerEmail: {
            type: String,
            required: true
        },

        pickupDate: {
            type: Date,
            required: true
        },

        returnDate: {
            type: Date,
            required: true
        },

        status: {
            type: String,
            default: "Pending"
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Booking", bookingSchema);
