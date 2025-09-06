import express, { Router } from "express";
import cors from "cors";
import bodyParser from "body-parser";
import "dotenv/config";
import connectToDb from "./config/db.js";
import authRouter from "./routes/auth.router.js";
import router from "./routes/product.router.js";


const app = express();
app.use(cors());
app.use(express.json());
app.use(bodyParser.json());
app.get("/", (req, res) => {
    res.send("<h1>hello</h1>");
});
app.use("/api/auth", authRouter);
app.use("/products", router);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    connectToDb();
    console.log(`Server started on port:${PORT}`);
    
})