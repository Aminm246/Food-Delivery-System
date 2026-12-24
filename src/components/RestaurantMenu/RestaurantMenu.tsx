import { useState, useEffect } from 'react';
import { getDishesByRestaurantId } from '../../services/DishService';
import { useParams } from 'react-router-dom';
import { Dish } from '../../types';

function RestaurantMenu() {

    const [dishes, setDishes] = useState<Dish[]>([]);
    const { id: restaurantId } = useParams();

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

    // Retrieve dishes whenever the restaurant ID changes
    useEffect(() => {
        loadDishes();
    }, [restaurantId]);

    return (
        <div>
            <h1>Restaurant Menu</h1>

            {dishes.map((dish) => (
                <div key={dish.id}>
                    <h2>{dish.name}</h2>
                    <p>{dish.description}</p>
                    <p>Price: ${dish.price}</p>
                    <p>Category: {dish.category}</p>
                </div>
            ))}
        </div>
    );
}

export default RestaurantMenu;