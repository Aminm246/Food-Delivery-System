import axios from 'axios';
import { Restaurant } from '../types';

const API_URL = "http://localhost:3001";

//export const
export const getRestaurantById = async (restaurantId: string) => {
    const response = await axios.get<Restaurant>(
        `${API_URL}/restaurants/${restaurantId}`
    );
    return response.data;
};

