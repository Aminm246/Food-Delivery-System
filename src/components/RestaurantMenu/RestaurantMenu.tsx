import { useState, useEffect } from 'react';
import { getDishesByRestaurantId } from '../../services/DishService';
import { useParams } from 'react-router-dom';

import { Dish, Restaurant } from '../../types';
import { getRestaurantById } from '../../services/RestaurantService';

import './RestaurantMenu.css';

function RestaurantMenu() {

    const [dishes, setDishes] = useState<Dish[]>([]);
    const { id: restaurantId } = useParams();
    const [restaurant, setRestaurant] = useState<Restaurant | null>(null);


    //new state variable inside the restaurant menu
    //const [dishes, setDishes] = useState<Dish[]>([]);

    // Retrieve dishes from the API
    const loadDishes = async () => {
        try {
            if (!restaurantId) return;

            const data = await getDishesByRestaurantId(restaurantId);
            console.log(data);
            setDishes(data || []);

        } catch (error) {
            console.log(`Error fetching dishes: ${error}`);
        }
    };


    const loadRestaurant = async () => {
        try {
            if (!restaurantId) return;

            const data = await getRestaurantById(restaurantId);
            setRestaurant(data);

        } catch (error) {
            console.log(`Error fetching restaurant: ${error}`);
        }
    };

    // Retrieve dishes whenever the restaurant ID changes
    useEffect(() => {
        loadDishes();
        loadRestaurant();
    }, [restaurantId]);

    return (
    <div className="restaurant-menu">

        <div className="restaurant-header">
            <h1>{restaurant?.name}</h1>
            <p>{restaurant?.description}</p>

            <div className="restaurant-info">
                <span>{restaurant?.cuisine}</span>
                <span>⭐ {restaurant?.rating}</span>
                <span>Delivery: {restaurant?.deliveryTime}</span>
            </div>
        </div>

        <h2 className="menu-title">Restaurant Menu</h2>

        <div className="dish-grid">
            {dishes.map((dish) => (
                <div className="dish-card" key={dish.id}>

                    <h3>{dish.name}</h3>

                    <p className="dish-description">
                        {dish.description}
                    </p>

                    <span className="dish-category">
                        {dish.category}
                    </span>

                    <p className="dish-price">
                        ${dish.price.toFixed(2)}
                    </p>

                </div>
            ))}
        </div>
    </div>
);
}

export default RestaurantMenu;