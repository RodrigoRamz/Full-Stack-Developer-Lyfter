
const API_URL = "https://api.restful-api.dev/objects";

const getObjects = async () => {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }

        const objects = await response.json();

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
