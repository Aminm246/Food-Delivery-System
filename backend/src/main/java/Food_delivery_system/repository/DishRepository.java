package Food_delivery_system.repository;

import Food_delivery_system.model.Dish;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface DishRepository extends JpaRepository<Dish, Long> {
	
	List<Dish> findByRestaurantId(Long restaurantId);
}
