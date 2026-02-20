const Item = require("../models/Item");

exports.createItem = async (req, res) => {
  try {
    const { itemName, quantity } = req.body;

    const item = await Item.create({
      userId: req.user._id,
      itemName,
      quantity,
    });

    res.status(201).json(item);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

exports.getMyItems = async (req, res) => {
  try {
    const items = await Item.find({ userId: req.user._id });
    res.json(items);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

exports.deleteItem = async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);

    if (!item) {
      return res.status(404).json({ message: "Item not found" });
    }

    if (item.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized" });
    }

    await item.deleteOne();
    res.json({ message: "Item deleted" });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};
