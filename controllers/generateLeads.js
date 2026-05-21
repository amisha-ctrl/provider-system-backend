const Lead = require("../model/Lead");
const assignProviders =
    require("../utils/assignedProviders");

exports.generateLeads = async (req, res) => {

    try {

        const promises = [];

        for (let i = 1; i <= 10; i++) {

            promises.push(

                (async () => {

                    const lead =
                        await Lead.create({

                            name: `Test User ${i}`,

                            phone:
                              `99999999${i}${Date.now()}`,

                            city: "Mumbai",

                            serviceType:
                                i % 3 === 0
                                ? "Service 3"
                                : i % 2 === 0
                                ? "Service 2"
                                : "Service 1",

                            description:
                                "Concurrency Test Lead"
                        });

                    const assignedProviders =
                        await assignProviders(
                            lead.serviceType
                        );

                    lead.assignedProviders =
                        assignedProviders.map(
                            provider => provider._id
                        );

                    await lead.save();

                })()
            );
        }

        // RUN ALL SIMULTANEOUSLY

        await Promise.all(promises);

        return res.status(200).json({
            success: true,
            message:
              "10 test leads generated successfully"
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