import axios from 'axios';

const BASE_URL = 'http://127.0.0.1:5001/api/items';

export const getItems = async (type = '') => {
  const params = type ? { type } : {};
  const response = await axios.get(BASE_URL, { params });
  return response.data;
};

export const getItemById = async (id) => {
  const response = await axios.get(`${BASE_URL}/${id}`);
  return response.data;
};