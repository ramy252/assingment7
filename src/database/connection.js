import { Sequelize } from "sequelize";

export const sequelize = new Sequelize("assignment7", "root", "", {
  host: "localhost",
  dialect: "mysql",
});

export const databaseConnection = async () => {
  try {
    await sequelize.authenticate();
    console.log("Connection has been established successfully.");
    
    // Sync models with database
    await sequelize.sync();
  } catch (error) {
    console.error("Unable to connect to the database:", error);
    throw error; // Re-throw error to stop bootstrap if connection fails
  }
};
