const express = require("express");
const router = express.Router();

const Order = require("../models/Order");

// Save Order
router.post("/", async (req, res) => {

    try {

        const order = new Order(req.body);

        await order.save();

        res.status(201).json({
            message: "Order placed successfully!",
            order
        });

    } catch (error) {

        res.status(500).json({
            message: "Failed to place order",
            error: error.message
        });

    }

});

module.exports = router;