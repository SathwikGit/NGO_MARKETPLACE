const express = require("express");
const router = express.Router();

const {
  createItem,
  getMyItems,
  deleteItem,
} = require("../controllers/itemController");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

router.post("/", authMiddleware, roleMiddleware(["USER", "NGO"]), createItem);

router.get("/", authMiddleware, roleMiddleware(["USER", "NGO"]), getMyItems);

router.delete(
  "/:id",
  authMiddleware,
  roleMiddleware(["USER", "NGO"]),
  deleteItem,
);

module.exports = router;
