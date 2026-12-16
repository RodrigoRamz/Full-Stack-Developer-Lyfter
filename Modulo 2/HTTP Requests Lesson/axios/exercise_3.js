
const api = require("./api");

const getObjectById = async (id) => {
    try {
        const response = await api.get(`/objects/${id}`);

        const object = response.data;

        console.log("Object retrieved successfully:");
        console.log(JSON.stringify(object, null, 2));

        return object;

    } catch (error) {
        if (error.response?.status === 404) {
            console.error(`Object with ID ${id} was not found.`);
        } else {
            console.error("Error retrieving object:", error.message);
        }
    }
};

const objectId = process.argv[2] || "ff808181a2289a8e01a23f12f50579c3";

getObjectById(objectId);
