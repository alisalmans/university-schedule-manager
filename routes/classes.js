const express = require('express');
const router = express.Router();
const Class = require('../models/Class');

// GET all classes
router.get('/', async (req, res) => {
  try {
    const classes = await Class.find();
    res.json(classes);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST add a new class
router.post('/', async (req, res) => {
  const newClass = new Class({
    subject: req.body.subject,
    teacher: req.body.teacher,
    day: req.body.day,
    time: req.body.time,
    room: req.body.room,
    semester: req.body.semester
  });
  try {
    const saved = await newClass.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// PUT update a class
router.put('/:id', async (req, res) => {
  try {
    const updated = await Class.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE a class
router.delete('/:id', async (req, res) => {
  try {
    await Class.findByIdAndDelete(req.params.id);
    res.json({ message: 'Class deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;