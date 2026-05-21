const { requestService } = require("../controllers/requestService.js");
const express = require("express");
const requestServiceRouter = express.Router();

requestServiceRouter.post("/request-service", requestService);

module.exports = requestServiceRouter;