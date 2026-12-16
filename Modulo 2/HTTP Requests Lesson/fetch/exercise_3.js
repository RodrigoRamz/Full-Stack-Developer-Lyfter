
const API_URL = "https://api.restful-api.dev/objects";

const getObjectById = async (id) => {
    try {
        const response = await fetch(`${API_URL}/${id}`);

        if (response.status === 404) {
            throw new Error(`Object with ID ${id} was not found.`);
        }

        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }

        const object = await response.json();

        console.log("Object retrieved successfully:");
        console.log(JSON.stringify(object, null, 2));

        return object;

    } catch (error) {
        console.error("Error retrieving object:", error.message);
    }
};

const objectId = process.argv[2] || "ff808181a2289a8e01a23ec0ab4f7871";

getObjectById(objectId);
