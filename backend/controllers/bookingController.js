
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

        if (
            !carId ||
            !carName ||
            !customerName ||
            !customerEmail ||
            !pickupDate ||
            !returnDate
        ) {
            return res.status(400).json({
                message: "Please fill in all booking details."
            });
        }

        // Convert dates to UTC date-only values
        const pickup = new Date(`${pickupDate.toString().slice(0, 10)}T00:00:00.000Z`);
        const returning = new Date(`${returnDate.toString().slice(0, 10)}T00:00:00.000Z`);

        if (
            Number.isNaN(pickup.getTime()) ||
            Number.isNaN(returning.getTime()) ||
            returning < pickup
        ) {
            return res.status(400).json({
                message: "Please select valid pickup and return dates."
            });
        }

        // Check for another booking during the same dates
        const existingBooking = await Booking.findOne({
            carId: Number(carId),
            status: { $ne: "Cancelled" },
            pickupDate: { $lte: returning },
            returnDate: { $gte: pickup }
        });

        if (existingBooking) {
            return res.status(409).json({
                message: "Sorry! This car is already booked for these dates."
            });
        }

        const booking = new Booking({
            carId,
            carName,
            customerName,
            customerEmail,
            pickupDate: pickup,
            returnDate: returning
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