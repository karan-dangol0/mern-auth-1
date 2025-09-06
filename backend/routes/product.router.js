import express from "express";
import ensureAuthentication from "../middlewares/auth.js";

const router = express.Router();

router.get("/",ensureAuthentication ,  (req, res) => {
    // console.log("logged in user details", req.user);
    
    
  res.status(200).json([
    {
      name: "mobile",
      price: 1000,
    },
    {
      name: "tv",
      price: 1000000,
    },
  ]);
});

export default router;