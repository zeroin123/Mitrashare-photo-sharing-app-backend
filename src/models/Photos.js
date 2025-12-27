import mongoose from "mongoose";

const PhotoSchema = new mongoose.Schema({
  url: { type: String, required: true },
  title: { type: String, required: true },
  ownerId: { type: String, required: true },
  sharedWith: { type: [String], default: [] },
});

export default mongoose.model("Photos", PhotoSchema);