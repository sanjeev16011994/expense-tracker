const express = require("express");
const dotenv = require("dotenv");
const mongoose = require("mongoose");
const morgan = require("morgan");
const cors = require("cors");
const transactionsRouter = require("./routes/transaction");
const { errorHandler, notFound } = require("./middleware/middleware");

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());
if (process.env.NODE_ENV === "development") app.use(morgan("dev"));

app.use("/api/transactions", transactionsRouter);

app.get("/", (req, res) => res.send("Transactions API"));

app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

async function start() {
  try {
    const mongoUri = process.env.MONGO_URI;
    console.log(mongoUri)
    if (!mongoUri) throw new Error("MONGO_URI not set in environment");
    await mongoose.connect(mongoUri);
    console.log("Connected to MongoDB");
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  } catch (err) {
    console.error("Failed to start server:", err);
    process.exit(1);
  }
}

start();
