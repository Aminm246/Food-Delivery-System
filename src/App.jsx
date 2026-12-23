import './App.css';
import RestaurantMenu from './components/RestaurantMenu/RestaurantMenu';
import {BrowserRouter, Routes, Route, Link} from 'react-router-dom';

function App() {
  return (
    /*<div className="App">
      <RestaurantMenu />
      
    </div>*/
    <BrowserRouter>
        <nav>
            {/*<Link to="/restaurant-menu">Restaurant Menu</Link> |*/}

            <Link to="/restaurant-menu/1">Pizza Palace</Link> |
            <Link to="/restaurant-menu/2">Burger House</Link>
        </nav>
        <Routes>
           {/*} <Route path="/restaurant-menu" element = {<RestaurantMenu />}></Route>*/}
           <Route path="/restaurant-menu/:restaurantId" element={<RestaurantMenu />} />

        </Routes>
    </BrowserRouter>
  );
}

export default App;
