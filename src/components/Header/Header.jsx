import { NavLink } from "react-router";
import "./Header.css"

const Header = () => {
    return (
        <div>
           <h2>This is header section </h2>
           <nav>
               <NavLink to="/">Home</NavLink>
               <NavLink to="/mobaile">Mobaile</NavLink>
               <NavLink to="/laptops">Laptops </NavLink>
               <NavLink to="/users">Users</NavLink>
               <NavLink to="/users2">Users2</NavLink>
               <NavLink to="/posts">Posts</NavLink>
           </nav>
        </div>
    );
};

export default Header;