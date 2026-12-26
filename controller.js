const fs = require("fs")

const writeDB = (data) => {
  return new Promise((resolve, reject) => {
    fs.writeFile("./database.json", data, (err) => {
      if(err) reject(err)
      else resolve()
    });
  })
};

const readDB = () => {
  return new Promise((resolve, reject) => {
    fs.readFile("./database.json", 'utf8', (err, data) => {
      if(err) reject(err)
      else resolve(data)
    }
    )
  })
};


exports.validateItem = async (req, res, next) => {
  try {
    const { title, content, type } = req.body;
    const item = { title, content, type };
    if (req.method == "POST") {
      if (!item.title) {
        return res.status(400).json({
          message: "Title is required",
        });
      }
    }

    if (item.title) {
      if (item.title.length > 100) {
        return res.status(400).json({
          message: "Title must be under 100 characters",
        });
      }

      if (item.type != "note" && item.type != "link") {
        return res.status(400).json({
          message: "Type must be either note or link",
        });
      }

      if (item.type == "link") {
        if (item.content) {
          const protocol = item.content.split(":")[0];
          if (protocol != "http" && protocol != "https") {
            return res.status(400).json({
              message: "The link must start with 'http' or 'https'",
            });
          }
        }
      }
    }

    if (req.method === "PATCH") {
      const database = JSON.parse(await readDB());
      const {id} = req.params;
      const foundItem = database.filter((item) => item.id == id);
      if (foundItem.length == 0) {
        return res.status(404).json({
          message: "Item not found",
        });
      }

      if (foundItem[0].type === "link") {
        console.log(item.content)
        if (item.content) {
          const protocol = item.content.split(":")[0];
          if (protocol != "http" && protocol != "https" ) {
            return res.status(400).json({
              message: "The link must start with 'http' or 'https'",
            });
          }
        }
      }
    }
    next()
  } catch (error) {
    res.status(500).json({
      message: "Failed to validate input",
      error: error.message
    })
  }
};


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


exports.allItems = async (req, res) => {
  try {
    const database = JSON.parse(await readDB())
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


exports.oneItem = async (req, res) => {
  try {
    const { id } = req.params;
    const database = JSON.parse(await readDB())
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


exports.filterByType = async (req, res) => {
  try {
    const { type } = req.query;
    const database = JSON.parse(await readDB())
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


exports.stats = async (req, res) => {
  try {
    const database = JSON.parse(await readDB())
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


exports.createItem = async (req, res) => {
  try {
    const { title, type, content} = req.body;

    const database = JSON.parse(await readDB());

    const IDs = [];
    database.forEach((item) => IDs.push(item.id) );
    const id = Math.max(...IDs) + 1;
    console.log("IDs", IDs);
    console.log("id" , id);

    const item = { id: id, title: title, type: type, content: content };

    database.push(item)

    const data = JSON.stringify(database, null, 2)
    await writeDB(data);

    res.status(201).json({
      message: "Item added",
      data: item
    })
  } catch (error) {
    res.status(500).json({
      message: "Failed to add item",
      error: error.message,
    });
  }
};


exports.updateItem = async (req, res) => {
  try {
    const {id} = req.params;
    const {title, type, content} = req.body;

    const database = JSON.parse(await readDB());
    const item = database.filter((item) => item.id == id);

    if (item.length == 0) {
      return res.status(404).json({
        message: "Item not found"
      })
    };

    if (title) {
      item[0].title = title
    };

    if (type) {
      item[0].type = type
    };

    if (content) {
      item[0].content = content
    };

    database.push(item);
    await writeDB(JSON.stringify(database, null, 2));

    res.status(200).json({
      message: "Item updated",
      data: item
    })
  } catch (error) {
    res.status(500).json({
      message: "Failed to update item",
      error: error.message,
    });
  }
};


exports.deleteItem = async (req, res) => {
  try {
    const {id} = req.params;
    const database = JSON.parse(await readDB());

    const item = database.findIndex((item) => item.id == id);

    if (item == -1) {
      return res.status(404).json({
        message: "Item not found",
      });
    }

    database.splice(item, 1);

    await writeDB(JSON.stringify(database, null, 2))

    res.status(200).json({
      message: "Item deleted"
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to delete item",
      error: error.message,
    });
  }
};

