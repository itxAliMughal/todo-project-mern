const express = require("express");
const app = express();
const cors = require("cors");
const todoRoutes = require("./routes/todoRoutes");
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(cors());

app.use("/todos", todoRoutes);

app.use("/", (req, res) => {
  res.status(404).send({ message: "route not found" });
});

app.listen(PORT, () => {
  console.log(`app is running on port ${PORT}`);
});
