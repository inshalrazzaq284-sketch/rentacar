/* global process */

require('dotenv').config();

const app = require('./app');
const connectDB = require('./config/db');
const Car = require('./models/carModel');
const cars = require('./models/carsData');

const PORT = 3000;

const startServer = async () => {
    try {
        await connectDB();

        // Check and insert cars into MongoDB
        for (const car of cars) {
            await Car.updateOne(
                { id: car.id },
                { $setOnInsert: car },
                { upsert: true }
            );
        }

        console.log('Cars data checked successfully!');

        app.listen(PORT, () => {
            console.log(`Server is running at http://localhost:${PORT}`);
        });

    } catch (error) {
        console.error('Server startup failed:', error.message);
        process.exit(1);
    }
};

startServer();