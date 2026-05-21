const { Schema, model } = require("mongoose");

const leadSchema = new Schema({
    name: {
        type: String,
        required: true
    },
    phone: {
        type: Number,
        required: true
    },
    city: {
        type: String,
        required: true
    },
    serviceType: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    assignedProviders: [
        {
            type: Schema.Types.ObjectId,
            ref: "Provider"
        }
    ]
}, { timestamps: true })

leadSchema.index(
    { phone: 1, serviceType: 1 },
    { unique: true }
);

module.exports = model("Lead", leadSchema);