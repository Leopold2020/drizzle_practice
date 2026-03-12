import express from "express";
import cors from "cors";
import { db } from "./database/db.js"
import { notes, type Note, type NewNote } from "./database/schema.js";

const app = express();
app.use(cors());
app.use(express.json());



app.listen(3000, () => {
  console.log("Listening on port 3000");
});