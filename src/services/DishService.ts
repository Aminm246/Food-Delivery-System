import axios from 'axios';
import { Dish } from '../types';

// Base URL
const API_URL = "http://localhost:3001";

// Retrieve all dishes
export const getAllDishes = async () => {
    const response = await axios.get<Dish[]>(`${API_URL}/dishes`);
    return response.data;
};

// Retrieve dishes for one restaurant only
export const getDishesByRestaurantId = async (restaurantId: string) => {
    const response = await axios.get<Dish[]>(
        `${API_URL}/dishes?restaurantId=${restaurantId}`
    );
    return response.data;
};