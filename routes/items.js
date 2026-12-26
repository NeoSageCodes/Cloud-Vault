const { createItem, updateItem, deleteItem, validateItem } = require("../controller");

const router = require("express").Router();


router.post("/", validateItem,createItem);
router.patch("/items/:id", validateItem, updateItem);
router.delete("/items/:id", deleteItem)


module.exports = router;