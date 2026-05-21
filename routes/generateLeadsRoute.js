const express = require("express");

const {
    generateLeads
} = require("../controllers/generateLeads");

const router = express.Router();

router.post(
    "/test/generate-leads",
    generateLeads
);

module.exports = router;