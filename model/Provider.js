const { Schema, model } = require("mongoose");

const providerSchema = new Schema({
    name: {
        type: String,
        required: true,
        unique: true
    },
    services: [
        {
            type: Schema.Types.ObjectId,
            ref: "Service"
        }
    ],
    monthlyQuota: {
        type: Number,
        default: 10
    },
    leadsAssignedThisMonth: {
        type: Number,
        default: 0
    }
})

module.exports = model("Provider", providerSchema);