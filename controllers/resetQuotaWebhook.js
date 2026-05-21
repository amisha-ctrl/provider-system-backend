const Provider = require("../model/Provider");

exports.resetQuotaWebhook = async (req, res) => {

    try {

        await Provider.updateMany(
            {},
            {
                $set: {
                    leadsAssignedThisMonth: 0
                }
            }
        );

        return res.status(200).json({
            success: true,
            message: "Provider quotas reset successfully"
        });

    }
    catch (error) {

        console.log(error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
};