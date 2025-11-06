import mongoose from "mongoose";
import "dotenv/config";


const url = process.env.MONGO_URL;
mongoose.connect(url)
    .then(() => {
        console.log("Connected to MongoDB");
    })
    .catch((err) => {
        console.error("Error connecting to MongoDB:", err);
    });
export default mongoose;