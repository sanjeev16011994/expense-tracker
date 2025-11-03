const express = require("express");
const router = express.Router();
const controller = require("../controllers/transactionController");
// const { validateCreate, validateUpdate } = require('../validation/transactionValidator');

router
  .route("/")
  .get(controller.getTransactions)
  // .post(validateCreate, controller.createTransaction);
  .post(controller.createTransaction);

router
  .route("/:id")
  .get(controller.getTransactions)
  // .put(validateUpdate, controller.updateTransaction)
  .put(controller.updateTransaction)
  .delete(controller.deleteTransaction);

module.exports = router;
