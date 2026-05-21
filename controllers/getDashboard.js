const Provider = require("../model/Provider");
const Lead = require("../model/Lead");

exports.getDashboard = async (req, res) => {

    try {

        const providers =
            await Provider.find();

        const dashboardData =
            await Promise.all(

                providers.map(async (provider) => {

                    const leads =
                        await Lead.find({
                            assignedProviders:
                                provider._id
                        });

                    return {

                        providerName:
                            provider.name,

                        remainingQuota:
                            provider.monthlyQuota -
                            provider.leadsAssignedThisMonth,

                        leadsReceived:
                            provider.leadsAssignedThisMonth,

                        assignedLeads:
                            leads
                    };
                })
            );

        return res.status(200).json({
            success: true,
            data: dashboardData
        });

    }
    catch (error) {

        console.log(error);

        return res.status(500).json({
            success: false
        });
    }
};