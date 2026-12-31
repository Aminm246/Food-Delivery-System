package Food_delivery_system.repository;
import org.springframework.data.jpa.repository.JpaRepository;

import Food_delivery_system.model.Restaurant;

public interface RestaurantRepository
        extends JpaRepository<Restaurant, Long> {

}

