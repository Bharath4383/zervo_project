const { redisClient } = require("../config/redis");

const rateLimiter = async (req, res, next) => {
  try {
    const userId = req.user.userId;
    const key = `user:${userId}`;

    let requestCount = await redisClient.get(key);

    if (!requestCount) {
      await redisClient.set(key, 1, {
        EX: 60,
      });

      return next();
    }

    requestCount = parseInt(requestCount);

    if (requestCount >= 10) {
      return res.status(429).json({
        success: false,
        message: "Too many requests. Try again after 1 minute.",
      });
    }

    await redisClient.incr(key);

    next();
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = rateLimiter;