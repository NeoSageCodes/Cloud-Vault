const express = require("express");
const cloudRouter = require("./routes")
const app = express();
const PORT = 3000;

app.use(cloudRouter);

app.listen(PORT, () => {
    console.log(`Server is running on PORT: ${PORT}`);
})