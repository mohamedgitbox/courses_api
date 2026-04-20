require("dotenv").config();
console.log(process.env.MONGO_URL);
const express = require("express");
const path = require('path');
const app = express();
const cors = require("cors");
const mongoose = require("mongoose");


const httpStatusText = require("./utils/httpStatusText");
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')))

const coursesRoutes = require("./routes/courses.routes");
const usersRoutes = require("./routes/users.routes");
app.use("/api/courses", coursesRoutes);
app.use("/api/users", usersRoutes);

app.use((req, res, next) => {
  return res
    .status(404)
    .json({ status: httpStatusText.ERROR, message: "this resource Not Found" });
});
// ⁡⁣⁢⁢global Error handler⁡
app.use((error, req, res, next) => {
  res
    .status(error.statusCode || 500)
    .json({ status: error.statusText, message: error.message });
});

mongoose
  .connect(process.env.MONGO_URL)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log(err));

app.listen(process.env.PORT, () => {
  console.log("listening on port: ", process.env.PORT);
});
