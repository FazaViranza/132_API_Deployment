const db = require('../models');

async function connectToDatabase() {
    try {
        await db.sequelize.authenticate();
        console.log('Database Connected successfully.');

        await db.sequelize.sync({ alter: false });
        console.log('Database synchronized');

    } catch (err) {
        console.error('Database connection error:', err.message);
        process.exit(1);
    }
}

module.exports = connectToDatabase;
