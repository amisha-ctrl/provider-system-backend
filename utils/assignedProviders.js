const Provider = require("../model/Provider.js");

const mandatoryProviders = {

    "Service 1": ["Provider 1"],

    "Service 2": ["Provider 5"],

    "Service 3": ["Provider 1", "Provider 4"]
};

const providerPools = {

    "Service 1": [
        "Provider 2",
        "Provider 3",
        "Provider 4"
    ],

    "Service 2": [
        "Provider 6",
        "Provider 7",
        "Provider 8"
    ],

    "Service 3": [
        "Provider 2",
        "Provider 3",
        "Provider 5",
        "Provider 6",
        "Provider 7",
        "Provider 8"
    ]
};

async function assignProviders(serviceType) {

    try {

        let assignedProviders = [];

        // -------------------------
        // MANDATORY PROVIDERS
        // -------------------------

        const mandatory =
            mandatoryProviders[serviceType];

        for (const providerName of mandatory) {

            const provider =
                await Provider.findOneAndUpdate(

                    {
                        name: providerName,
                        leadsAssignedThisMonth: {
                            $lt: 10
                        }
                    },

                    {
                        $inc: {
                            leadsAssignedThisMonth: 1
                        }
                    },

                    {
                        returnDocument: "after"
                    }
                );

            if (provider) {
                assignedProviders.push(provider);
            }
        }

        // -------------------------
        // FAIR DISTRIBUTION
        // -------------------------

        const remainingSlots =
            3 - assignedProviders.length;

        const pools =
            providerPools[serviceType];

        for (let i = 0; i < remainingSlots; i++) {

            const provider =
                await Provider.findOneAndUpdate(

                    {
                        name: { $in: pools },

                        leadsAssignedThisMonth: {
                            $lt: 10
                        },

                        _id: {
                            $nin:
                              assignedProviders.map(
                                p => p._id
                              )
                        }
                    },

                    {
                        $inc: {
                            leadsAssignedThisMonth: 1
                        }
                    },

                    {
                        sort: {
                            leadsAssignedThisMonth: 1
                        },

                        returnDocument: "after"
                    }
                );

            if (provider) {

                assignedProviders.push(provider);
            }
        }

        // -------------------------
        // FINAL CHECK
        // -------------------------

        if (assignedProviders.length !== 3) {

            throw new Error(
                "Unable to assign 3 providers"
            );
        }

        return assignedProviders;

    }
    catch (error) {

        console.log(error);

        throw error;
    }
}

module.exports = assignProviders;