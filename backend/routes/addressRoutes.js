import express from "express";

import {
    saveAddress,
    getAddresses
} from "../controllers/addressController.js";

const router = express.Router();

// SAVE ADDRESS
router.post("/add", saveAddress);

// GET ADDRESS BY USER ID
router.get("/:userId", getAddresses);

export default router;