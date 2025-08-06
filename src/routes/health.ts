import express from 'express';
import mongoose from 'mongoose';

const router = express.Router();

// @desc    Health check
// @route   GET /api/health
// @access  Public
router.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'API is healthy',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    environment: process.env.NODE_ENV,
  });
});

// @desc    Database health check
// @route   GET /api/health/db
// @access  Public
router.get('/db', async (req, res) => {
  try {
    const dbState = mongoose.connection.readyState;
    const dbStatus = {
      0: 'disconnected',
      1: 'connected',
      2: 'connecting',
      3: 'disconnecting',
    };

    res.status(200).json({
      success: true,
      database: {
        status: dbStatus[dbState as keyof typeof dbStatus],
        readyState: dbState,
      },
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Database health check failed',
      timestamp: new Date().toISOString(),
    });
  }
});

export default router; 