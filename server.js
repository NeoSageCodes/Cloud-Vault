const express = require("express");
const homeRouter = require("./routes/home");
const itemsRouter = require("./routes/items");
const logger = require("./logger")
const app = express();
const PORT = 3000;

app.use(express.json());
app.use(logger);
app.use( homeRouter);
app.use( itemsRouter);

app.listen(PORT, () => {
  console.log(`Server is running on PORT: ${PORT}`);
});


