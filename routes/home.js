const router = require("express").Router();
const { homePage, allItems, filterByType, stats, oneItem } = require("../controller");

router.get("/", homePage);
router.get("/items", allItems);
router.get("/items/:id", oneItem)
router.get("/filterItems", filterByType);
router.get("/stats", stats);

module.exports = router;
