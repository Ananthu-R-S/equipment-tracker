
import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:4000/api"
});

const getHeaders = () => {
  const token = localStorage.getItem("token");

  return {
    Authorization: "Bearer " + token
  };
};

export const getEquipment = async () => {
  const response = await api.get("/equipment", {
    headers: getHeaders()
  });

  return response.data;
};

export const addEquipment = async (data) => {
  const response = await api.post("/equipment", data, {
    headers: getHeaders()
  });

  return response.data;
};

export const updateEquipment = async (id, data) => {
  const response = await api.put("/equipment/" + id, data, {
    headers: getHeaders()
  });

  return response.data;
};

export const deleteEquipment = async (id) => {
  const response = await api.delete("/equipment/" + id, {
    headers: getHeaders()
  });

  return response.data;
};
