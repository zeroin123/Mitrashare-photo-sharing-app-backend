import mongoose from "mongoose";
import "dotenv/config";

import  {connectDB}  from "./db/db.js";

import Users from "./models/Users.js";
import Photos from "./models/Photos.js";


import { users, photos } from "./fake-data.js";

async function seed() {
  await connectDB();

  await Promise.all([
    Users.deleteMany({}),
    Photos.deleteMany({}),
  ]);

  await Users.insertMany(users);
  await Photos.insertMany(photos);

  console.log("Database seeded successfully");

  await mongoose.disconnect();
}

seed().catch(err => {
  console.error(err);
  process.exit(1);
});
