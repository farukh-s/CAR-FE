import axiosConfig from "./axiosConfig";
import { baseURL } from "./BaseUrl";

export const getCars = async () => {
  return await axiosConfig("get", `${baseURL}/cars`, "");
};

export const addCars = async (reqBody) => {
  return await axiosConfig("post", `${baseURL}/cars`, reqBody);
};

export const deleteCars = async (id) => {
  return await axiosConfig("delete", `${baseURL}/cars/${id}`, {});
};

export const editCars = async (id, reqBody) => {
  return await axiosConfig("put", `${baseURL}/cars/${id}`, reqBody);
};