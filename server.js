const express = require("express");
const connectDB = require("./config/db.js");
const cors = require("cors");

connectDB();

const app = express();

const requestServiceRoute = require("./routes/requestServiceRoute.js");
const getDashboardRoute = require("./routes/getDashboardRoute.js");
const resetQuotaWebhookRoute = require("./routes/resetQuotaWebhookRoute");
const generateLeadsRoute = require("./routes/generateLeadsRoute");

app.use(cors());
app.use(express.json());

app.use("/api", requestServiceRoute);
app.use("/api", getDashboardRoute);
app.use("/api", resetQuotaWebhookRoute);
app.use("/api", generateLeadsRoute);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {

    console.log(
        "Server is listening on port 3000...."
    );
});