const History = require("../models/History");

exports.saveHistory = async (req, res) => {
  try {
    const { expression, result } = req.body;

    const history = new History({
      expression,
      result,
    });

    await history.save();

    res.status(201).json(history);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getHistory = async (req, res) => {
  try {
    const history = await History.find().sort({ createdAt: -1 });

    res.json(history);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};