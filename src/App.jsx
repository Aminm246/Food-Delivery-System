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
            <Link to="/restaurant-menu">Restaurant Menu</Link> |
        </nav>
        <Routes>
            <Route path="/restaurant-menu" element = {<RestaurantMenu />}></Route>

        </Routes>
    </BrowserRouter>
  );
}

export default App;
