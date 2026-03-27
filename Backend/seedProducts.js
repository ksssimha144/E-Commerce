import mongoose from "mongoose";
import dotenv from "dotenv";
import { ProductModel } from "./src/models/productsModel.js";
import productsJSON from "../Frontend/src/products.js";

dotenv.config();

const seedDB = async () => {
  try {
    const url = process.env.mongo_url;
    if (!url) {
      console.error("mongo_url is not defined in .env file");
      process.exit(1);
    }

    console.log("Connecting to MongoDB...");
    await mongoose.connect(url);
    console.log("Connected to MongoDB");

    console.log("Parsing products...");
    const productsArray = JSON.parse(productsJSON);

    console.log("Deleting existing products...");
    await ProductModel.deleteMany({});
    
    console.log(`Inserting ${productsArray.length} products...`);
    await ProductModel.insertMany(productsArray);
    
    console.log("Products seeded successfully!");
    process.exit(0);
  } catch (error) {
    console.error("Error seeding products:", error);
    process.exit(1);
  }
};

seedDB();
