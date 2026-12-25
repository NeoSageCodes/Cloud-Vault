const database = require("./database");


exports.homePage = (req, res) => {
  try {
    res.status(200).json({
      message: "CloudVault API is running",
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch homepage",
      error: error.message,
    });
  }
};

exports.allItems = (req, res) => {
  try {
    res.status(200).json({
      message: `All items found and the total is ${database.length}`,
      data: database,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to retrieve all items",
      error: error.message,
    });
  }
};


exports.oneItem = (req, res) => {
  try {
    const { id } = req.params;
    const item = database.find((item) => item.id == id);

    if (!item) {
      return res.status(404).json({
        message: "Item not found",
      });
    }

    res.status(200).json({
      message: "Item found",
      data: item,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to get item",
      error: error.message,
    });
  }
};


exports.filterByType = (req, res) => {
  try {
    const { type } = req.query;
    const items = database.filter((item) => item.type == type);

    if (items.length == 0) {
      return res.status(404).json({
      message: "Item type must be inputted and must be note or link",
      });
    }

    if (items) {
      if (type == "note") {
        return res.status(200).json({
          message: `All notes gotten and the total is ${items.length}`,
          data: items,
        });
      }

      if (type == "link") {
        return res.status(200).json({
          message: `All links gotten and the total is ${items.length}`,
          data: items,
        });
      }
    } 

  } catch (error) {
    res.status(500).json({
      message: "Failed to get all notes or links",
      error: error.message,
    });
  }
};


exports.stats = (req, res) => {
  try {
    const links = database.filter((item) => item.type == "link");
    const notes = database.filter((item) => item.type == "note");
    const linkStats = links.length;
    const noteStats = notes.length;

    res.status(200).json({
      message: "Stats gotten",
      data: `Notes - ${noteStats} & Links - ${linkStats}`,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to get stats",
      error: error.message,
    });
  }
};
