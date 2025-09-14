import axios from 'axios';

const API_URL = 'http://localhost:8089/api';

export const getAllEvents = async () => {
    const response = await axios.get(`${API_URL}/events`);
    return response.data;
};

export const getEventById = async (id) => {
    const response = await axios.get(`${API_URL}/events/${id}`);
    return response.data;
};

export const createEvent = async (event) => {
    const response = await axios.post(`${API_URL}/events`, event);
    return response.data;
};

export const updateEvent = async (id, event) => {
    const response = await axios.put(`${API_URL}/events/${id}`, event);
    return response.data;
};

export const deleteEvent = async (id) => {
    await axios.delete(`${API_URL}/events/${id}`);
};