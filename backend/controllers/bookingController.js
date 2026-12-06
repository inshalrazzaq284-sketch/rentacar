
const Booking = require("../models/bookingModel");

// Create a new booking
const createBooking = async (req, res) => {
    try {
        const {
            carId,
            carName,
            customerName,
            customerEmail,
            pickupDate,
            returnDate
        } = req.body;

        const booking = new Booking({
            carId,
            carName,
            customerName,
            customerEmail,
            pickupDate,
            returnDate
        });

        const savedBooking = await booking.save();

        res.status(201).json({
            message: "Booking created successfully!",
            booking: savedBooking
        });

    } catch (error) {
        res.status(500).json({
            message: "Booking failed",
            error: error.message
        });
    }
};

// Get all bookings
const getBookings = async (req, res) => {
    try {
        const bookings = await Booking.find();

        res.status(200).json(bookings);

    } catch (error) {
        res.status(500).json({
            message: "Unable to get bookings",
            error: error.message
        });
    }
};

module.exports = {
    createBooking,
    getBookings
};
