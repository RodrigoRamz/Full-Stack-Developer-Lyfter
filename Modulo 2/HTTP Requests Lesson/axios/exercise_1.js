
const api = require("./api");

const getObjects = async () => {
    try {
        const response = await api.get("/objects");

        const objects = response.data;

        const filteredObjects = objects.filter(
            (object) => object.data != null
        );

        console.log("Objects with data:");
        console.log(JSON.stringify(filteredObjects, null, 2));

        return filteredObjects;

    } catch (error) {
        console.error("Error retrieving objects:", error.message);
    }
};

getObjects();
