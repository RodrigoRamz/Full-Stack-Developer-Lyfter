
const API_URL = "https://api.restful-api.dev/objects";

const createObject = async (objectData) => {
    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(objectData)
        });

        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }

        const createdObject = await response.json();

        console.log("Object created successfully:");
        console.log(JSON.stringify(createdObject, null, 2));

        console.log("Object ID:", createdObject.id);

        return createdObject;

    } catch (error) {
        console.error("Error creating object:", error.message);
    }
};

const sportsItem = {
    name: "Specialized Stumpjumper S-Works",
    data: {
        brand: "Specialized",
        category: "Mountain Bike",
        model: "Stumpjumper",
        year: 2019,
        price: 6500
    }
};

createObject(sportsItem);
