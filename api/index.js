const app = require('../Backend/src/app');
const { connectDB } = require('../Backend/src/config/db');

module.exports = async (req, res) => {
  try {
    await connectDB();
  } catch (err) {
    console.error('Database connection failed:', err);
    return res.status(500).json({
      statusCode: 500,
      success: false,
      message: 'Database connection failed. Verify MONGODB_URI and MongoDB Atlas Network Access.',
    });
  }

  return app(req, res);
};
