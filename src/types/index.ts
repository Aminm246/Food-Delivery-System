// Shared types. Field names match db.json exactly.

export interface Restaurant {
  id: number;
  name: string;
  description: string;
  cuisine: string;
  rating: number;
  deliveryTime: string;
  image: string;
}

export interface Dish {
  id: number;
  restaurantId: number;
  name: string;
  description: string;
  price: number;
  category: string;
  available: boolean;
  veg: boolean;
}

// The password in db.json is left out on purpose, so it is never kept in app state.
export interface User {
  id: number;
  username: string;
  name: string;
}

export interface CartItem {
  id: number;
  dishId: number;
  name: string;
  price: number;
  quantity: number;
}