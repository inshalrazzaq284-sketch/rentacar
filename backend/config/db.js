const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI, {
            serverSelectionTimeoutMS: 10000
        });

        console.log('MongoDB Connected Successfully!');

    } catch (error) {
        console.log('MongoDB Connection Failed!');
        console.log('Error:', error.message);

        console.log('\nDetailed Server Errors:');

        if (error.reason && error.reason.servers) {
            for (const [address, server] of error.reason.servers) {
                console.log('\nServer:', address);
                console.log('Name:', server.error?.name);
                console.log('Message:', server.error?.message);
                console.log('Cause:', server.error?.cause?.message);
            }
        }

        process.exit(1);
    }
};

module.exports = connectDB;