package Food_delivery_system.controller;

import org.springframework.web.bind.annotation.*;

import Food_delivery_system.model.Dish;
import Food_delivery_system.model.Restaurant;
import Food_delivery_system.service.RestaurantService;
import Food_delivery_system.service.DishService;

import java.util.List;

@RestController
@RequestMapping("/api/restaurants")
@CrossOrigin(origins = "http://localhost:3000")
public class RestaurantController {

    private final RestaurantService restaurantService;
    private final DishService dishService;

    public RestaurantController(RestaurantService restaurantService, DishService dishService) {
        this.restaurantService = restaurantService;
        this.dishService = dishService;
    }
    
    // GET all restaurants
    @GetMapping
    public List<Restaurant> getAllRestaurants() {
        return restaurantService.getAllRestaurants();
    }

    // POST a new restaurant
    @PostMapping
    public Restaurant addRestaurant(@RequestBody Restaurant restaurant) {
        return restaurantService.addRestaurant(restaurant);
    }
    
    @GetMapping("/{id}/dishes")
    public List<Dish> getRestaurantDishes(@PathVariable Long id) {
        return dishService.getDishesByRestaurant(id);
    }
    
    @GetMapping("/{id}")
    public Restaurant getRestaurantById(@PathVariable Long id) {
        return restaurantService.getRestaurantById(id);
    }
}