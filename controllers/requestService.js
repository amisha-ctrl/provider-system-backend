const Lead = require("../model/Lead.js");
const assignProviders = require("../utils/assignedProviders.js");

exports.requestService = async (req, res) => {

    try {
        const { name, phone, city, serviceType, description } = req.body;

        // Validation
        if (!name || !phone || !city || !serviceType || !description) {
            return res.status(400).json({
                success: false,
                message: "Please provide all details"
            });
        }

        // Create Lead
        const newLead = await Lead.create({ name, phone, city, serviceType, description });

        const assignedProviders = await assignProviders(serviceType);

        newLead.assignedProviders = assignedProviders.map(provider => provider._id);

        await newLead.save();
        
        return res.status(201).json({ success: true, message: "Service requested successfully", lead: newLead });
    }
    catch (error) {
        if (error.code === 11000) {

            return res.status(409).json({
                success: false,
                message:
                  "This phone number already requested this service"
            });
        }

        console.log(error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
};