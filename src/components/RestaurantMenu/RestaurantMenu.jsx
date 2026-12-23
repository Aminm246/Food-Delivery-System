import { useState, useEffect } from 'react';
//importing the service
import { getAllDishes } from '../../services/DishService';
import { getDishesByRestaurantId } from '../../services/DishService';
import { useParams } from 'react-router-dom';

function RestaurantMenu(){

    const [products, setProducts] = useState([]);
    const [dishes, setDishes] = useState([]);
    const { restaurantId } = useParams();

    //retrive dishes from the API
    const loadDishes = async ()=>{
        try{
            //const data = await getAllDishes();
            //const data = await getAllDishes();
            const data = await getDishesByRestaurantId(restaurantId);
            console.log(data);
            setDishes(data || []);

        } catch(error){
            console.log(`Error fetching dishes: ${error}`);
        }
    }

    // Used when you want to execute a function automatically after the component renders (such as fetching data from api)
    useEffect(()=>{
        loadDishes();
    }, [restaurantId]);


    //creating an array called items 
   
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