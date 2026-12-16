
const api = require("./api");

const createObject = async (objectData) => {
    try {
        const response = await api.post("/objects", objectData);

        const createdObject = response.data;

        console.log("Object created successfully:");
        console.log(JSON.stringify(createdObject, null, 2));

        console.log("Object ID:", createdObject.id);

        return createdObject;

    } catch (error) {
        console.error("Error creating object:", error.message);
    }
};

const sportsItem = {
    name: "Specialized Epic 8 S-Works",
    data: {
        brand: "Specialized",
        category: "Cross Country Mountain Bike",
        model: "Epic 8",
        year: 2025,
        price: 12000
    }
};

createObject(sportsItem);
