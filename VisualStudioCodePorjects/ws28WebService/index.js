const port = 3017;
const express = require("express");
const app = express();
const mongoose = require("mongoose");


mongoose.connect(`mongodb+srv://erickrevelo57_db_user:O29TA9CCCxutp3yf@cluster0.g9ftrxt.mongodb.net/oop`);

const db = mongoose.connection;
db.on("error", (error) => console.error(error));
db.once("open", () => console.log("System connected to Erick Revelo MongoDB Database"));

app.use(express.json());
const customerRouter = require("./routes/customerRoutes");
app.use("/computerstore", customerRouter);

app.listen(port, () => console.log("Erick's Computers Store Server is running on port --> " + port));