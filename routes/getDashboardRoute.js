const { getDashboard } = require("../controllers/getDashboard.js");
const express = require("express");
const dashboardRouter = express.Router();

dashboardRouter.get("/dashboard", getDashboard);

module.exports = dashboardRouter;