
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
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const [selectedCategory, setSelectedCategory] = useState<string>("All");
    const [selectedPrice, setSelectedPrice] = useState<string>("All");
    const [selectedVeg, setSelectedVeg] = useState<string>("All");

    // Retrieve dishes from Spring Boot
    const loadDishes = async () => {
        if (!restaurantId) return;

        const data = await getDishesByRestaurantId(restaurantId);
        setDishes(data || []);
    };

    // Retrieve restaurant information from Spring Boot
    const loadRestaurant = async () => {
        if (!restaurantId) return;

        const data = await getRestaurantById(restaurantId);
        setRestaurant(data);
    };

    useEffect(() => {
        const loadData = async () => {
            try {
                setLoading(true);
                setError('');

                await Promise.all([
                    loadDishes(),
                    loadRestaurant()
                ]);
            } catch (error) {
                console.error('Error loading restaurant menu:', error);
                setError('Unable to load restaurant menu. Please try again.');
            } finally {
                setLoading(false);
            }
        };

        loadData();
    }, [restaurantId]);

    const categories = Array.from(
        new Set(dishes.map(dish => dish.category))
    );

    const filteredDishes = dishes.filter((dish) => {
        const matchesCategory =
            selectedCategory === "All" ||
            dish.category === selectedCategory;

        const matchesPrice =
            selectedPrice === "All" ||
            dish.price <= Number(selectedPrice);

        const matchesVeg =
            selectedVeg === "All" ||
            (selectedVeg === "Veg" && dish.veg === true) ||
            (selectedVeg === "Non-Veg" && dish.veg === false);

        return matchesCategory && matchesPrice && matchesVeg;
    });

    if (loading) {
        return <p>Loading restaurant menu...</p>;
    }

    if (error) {
        return <p>{error}</p>;
    }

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

            <div className="menu-filters">

                <div className="filter-group">
                    <label htmlFor="category">Category</label>
                    <select
                        id="category"
                        value={selectedCategory}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                    >
                        <option value="All">All Categories</option>

                        {categories.map((category) => (
                            <option key={category} value={category}>
                                {category}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="filter-group">
                    <label htmlFor="price">Price</label>
                    <select
                        id="price"
                        value={selectedPrice}
                        onChange={(e) => setSelectedPrice(e.target.value)}
                    >
                        <option value="All">All Prices</option>
                        <option value="10">$10 or less</option>
                        <option value="15">$15 or less</option>
                        <option value="20">$20 or less</option>
                    </select>
                </div>

                <div className="filter-group">
                    <label htmlFor="veg">Food Type</label>
                    <select
                        id="veg"
                        value={selectedVeg}
                        onChange={(e) => setSelectedVeg(e.target.value)}
                    >
                        <option value="All">All Types</option>
                        <option value="Veg">Veg</option>
                        <option value="Non-Veg">Non-Veg</option>
                    </select>
                </div>

            </div>

            <div className="dish-grid">
                {filteredDishes.map((dish) => (
                    <div className="dish-card" key={dish.id}>

                        {dish.image && (
                            <img
                                src={dish.image}
                                alt={dish.name}
                                className="dish-image"
                            />
                        )}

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
