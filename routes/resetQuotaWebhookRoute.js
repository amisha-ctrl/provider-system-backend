const express = require("express");

const {
    resetQuotaWebhook
} = require("../controllers/resetQuotaWebhook");

const router = express.Router();

router.post(
    "/webhook/reset-quota",
    resetQuotaWebhook
);

module.exports = router;