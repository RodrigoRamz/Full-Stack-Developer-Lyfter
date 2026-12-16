
const api = require("./api");

const updateObject = async (id, updatedData) => {
    try {
        const currentResponse = await api.get(`/objects/${id}`);

        const currentObject = currentResponse.data;

        const response = await api.patch(`/objects/${id}`, {
            data: {
                ...currentObject.data,
                ...updatedData
            }
        });

        const updatedObject = response.data;

        console.log("Object updated successfully:");
        console.log(JSON.stringify(updatedObject, null, 2));

        return updatedObject;

    } catch (error) {
        if (error.response?.status === 404) {
            console.error(`Object with ID ${id} was not found.`);
        } else {
            console.error("Error updating object:", error.message);
        }
    }
};

const objectId = process.argv[2] || "ff808181a2289a8e01a23f12f50579c3";

const updatedData = {
    year: 2026,
    price: 10500
};

updateObject(objectId, updatedData);
