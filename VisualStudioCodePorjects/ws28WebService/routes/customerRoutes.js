const express = require("express");
const customer = require("../models/customer");
const router = express.Router();

// 1. READ
router.get("/customers", async (req, res) => {
    try {
        const customers = await customer.find();
        res.json(customers);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// 2. READ BY ID 
router.get("/customers/:id", async (req, res) => {
    try {
        const oneCustomer = await customer.findOne({ id: req.params.id });
        if (!oneCustomer) return res.status(404).json({ message: "Customer not found" });
        res.json(oneCustomer);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// 3. CREATE
router.post("/customers", async (req, res) => {
    const newCustomer = new customer({
        id: req.body.id,
        name: req.body.name,
        age: req.body.age,
        moneySpent: req.body.moneySpent
    });

    try {
        const savedCustomer = await newCustomer.save();
        res.status(201).json(savedCustomer);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// 4. UPDATE
router.put("/customers/:id", async (req, res) => {
    try {
        const updatedCustomer = await customer.findOneAndUpdate(
            { id: req.params.id },
            {
                name: req.body.name,
                age: req.body.age,
                moneySpent: req.body.moneySpent
            },
            { new: true }
        );

        if (!updatedCustomer) return res.status(404).json({ message: "Customer not found" });
        res.json(updatedCustomer);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// 5. DELETE
router.delete("/customers/:id", async (req, res) => {
    try {
        const deletedCustomer = await customer.findOneAndDelete({ id: req.params.id });
        if (!deletedCustomer) return res.status(404).json({ message: "Customer not found" });
        res.json({ message: "Customer deleted successfully", deletedCustomer });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;