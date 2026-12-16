
const API_URL = "https://api.restful-api.dev/objects";

const updateObject = async (id, updatedData) => {
    try {
        const currentResponse = await fetch(`${API_URL}/${id}`);

        if (currentResponse.status === 404) {
            throw new Error(`Object with ID ${id} was not found.`);
        }

        if (!currentResponse.ok) {
            throw new Error(`HTTP error: ${currentResponse.status}`);
        }

        const currentObject = await currentResponse.json();

        const response = await fetch(`${API_URL}/${id}`, {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                data: {
                    ...currentObject.data,
                    ...updatedData
                }
            })
        });

        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }

        const updatedObject = await response.json();

        console.log("Object updated successfully:");
        console.log(JSON.stringify(updatedObject, null, 2));

        return updatedObject;

    } catch (error) {
        console.error("Error updating object:", error.message);
    }
};

const objectId = process.argv[2] || "ff808181a2289a8e01a23ec0ab4f7871";

const updatedData = {
    year: 2020,
    price: 5800
};

updateObject(objectId, updatedData);
