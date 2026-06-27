const app = require("./app");
const { sequelize, connectDB } = require("./config/db");
const { connectRedis } = require("./config/redis");

require("./models");

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();

  await connectRedis();

  await sequelize.sync();

  app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
  });
};

startServer();