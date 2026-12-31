import axios from 'axios';
import { Restaurant } from '../types';

const API_URL = "http://localhost:8080/api/restaurants";

// Get all restaurants
export const getAllRestaurants = async () => {
    const response = await axios.get<Restaurant[]>(API_URL);
    return response.data;
};

// Get one restaurant by ID
export const getRestaurantById = async (restaurantId: string) => {
    const response = await axios.get<Restaurant>(
        `${API_URL}/${restaurantId}`
    );
    return response.data;
};


