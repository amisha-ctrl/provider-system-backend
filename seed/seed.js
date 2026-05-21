require("dotenv").config();
const mongoose = require("mongoose");

const Service = require("../model/Service.js");
const Provider = require("../model/Provider.js");

const seedData = async () => {
    try {
        await mongoose.connect(`${process.env.MONGO_URL}`);
        console.log("DB Connected");

        await Service.deleteMany();
        await Provider.deleteMany();

        const service1 = await Service.create({
            name: "Service 1"
        })
        const service2 = await Service.create({
            name: "Service 2"
        })
        const service3 = await Service.create({
            name: "Service 3"
        })

        const providers = [
            {
                name: "Provider 1",
                services: [service1._id, service3._id]
            },
            {
                name: "Provider 2",
                services: [service1._id, service3._id]
            },
            {
                name: "Provider 3",
                services: [service1._id, service3._id]
            },
            {
                name: "Provider 4",
                services: [service1._id, service3._id]
            },
            {
                name: "Provider 5",
                services: [service2._id, service3._id]
            },
            {
                name: "Provider 6",
                services: [service2._id, service3._id]
            },
            {
                name: "Provider 7",
                services: [service2._id, service3._id]
            },
            {
                name: "Provider 8",
                services: [service2._id, service3._id]
            },
        ]

        await Provider.insertMany(providers);
        console.log("Seed Data Inserted");

        process.exit();
    }
    catch (error) {
        console.log(error);

        process.exit(1);
    }
}

seedData();