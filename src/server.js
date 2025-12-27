import dotenv from "dotenv";
dotenv.config();

import express from "express";
import { connectDB } from "./db/db.js";
import { routes, protectRouteMiddleWare } from "./routes/index.js";
import bodyParser from "body-parser";
import admin from "firebase-admin";
import path from "path";
import { fileURLToPath } from "url";
import  fileUpload from 'express-fileupload';


import fs from "fs";

const credentials = JSON.parse(
  fs.readFileSync(new URL("./credentials.json", import.meta.url))
);

admin.initializeApp({
  credential: admin.credential.cert(credentials)
});

const app = express();
const PORT = 8080;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.static(__dirname + "/uploads/"));
app.use(bodyParser.json());
app.use(fileUpload())

routes.forEach(route => {
  app[route.method](route.path,protectRouteMiddleWare, route.handler);
});

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log("Server is listening on port 8080");
  });
});
