
import { configDotenv } from "dotenv"; 
// Load .env file
configDotenv();
// Create an env object for easy access
const env = {
  PORT: process.env.PORT,
  MONGO_URI: process.env.MONGO_URI,
  JWT_SECRET: process.env.JWT_SECRET,
  JWT_EXPIRE: process.env.JWT_EXPIRE,
  STRIPE_SECRET_KEY: process.env.STRIPE_SECRET_KEY
};

export default env;
