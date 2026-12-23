import axios from 'axios';


//base url
const API_URL = "http://localhost:3001";

/*
1. Use axios.get() to request /dishes.
2. Store the result in a variable called response.
3. Return response.data.
4. Export the function.
*/
export const getAllProducts = async () => {
    const response = await axios.get(`${API_URL}/products`);
    return response.data;
};

export const getAllDishes = async () => {
    const response = await axios.get(`${API_URL}/dishes`);
    return response.data;
}
//diplay dishes for one restaurant only
export const getDishesByRestaurantId = async (restaurantId) => {
    // Make an Axios GET request using restaurantId
    const response = await axios.get(`${API_URL}/dishes?restaurantId=${restaurantId}`);
    return response.data;
};