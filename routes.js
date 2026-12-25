const router = require("express").Router();
const { homePage, allItems, filterByType, stats } = require("./controller")

router.get("/", homePage);
router.get("/items", allItems);
router.get("/filterItems", filterByType);
router.get("/stats", stats)

module.exports = router