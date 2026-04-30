import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import UserRoute from "./routes/UserRoute.js";
import dotenv from "dotenv";   
dotenv.config();     
 

const app = express();
mongoose.connect(
  process.env.MONGO_URI 
);
const db = mongoose.connection;
db.on('error', (error) => console.log(error));
db.once('open', () => console.log('Database Connected...'));
 
app.use(cors());
app.use(express.json());
app.use("/users", UserRoute);

const PORT = process.env.PORT || 5001;
 
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});