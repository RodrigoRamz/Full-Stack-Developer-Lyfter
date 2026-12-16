
const api = axios.create({
    baseURL: "https://api.restful-api.dev",
    timeout: 10000,
    headers: {
        "Content-Type": "application/json"
    }
});

const createObject = async (objectData) => {
    const response = await api.post("/objects", objectData);

    return response.data;
};

const getObjectById = async (id) => {
    const response = await api.get(`/objects/${id}`);

    return response.data;
};

const updateObject = async (id, updatedData) => {
    const currentObject = await getObjectById(id);

    const response = await api.patch(`/objects/${id}`, {
        data: {
            ...currentObject.data,
            ...updatedData
        }
    });

    return response.data;
};
