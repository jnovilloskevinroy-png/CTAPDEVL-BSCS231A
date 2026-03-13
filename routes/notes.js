const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
    res.json({ message: "Welcome to the Notes API" });
});

router.get('/:id', (req, res) => {
    res.json({ message: `You requested note with ID: ${req.params.id}` });
});

router.post('/', (req, res) => {
    res.json({ message: "Note created successfully!" });
});

router.delete('/:id', (req, res) => {
    res.json({ message: `Note with ID: ${req.params.id} deleted successfully!` });
});

router.patch('/:id', (req, res) => {
    res.json({ message: `Note with ID: ${req.params.id} updated successfully!` });
});
module.exports = router;