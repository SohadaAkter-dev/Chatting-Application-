import { NavLink } from "react-router-dom";
import Sidebar from "./Sidebar";
import Profile from "./Components/Profile";
import Chat from "./Components/Chat";
import Notification from "./Components/Notification";
import Friend from "./Components/Friend";
import Contact from "./Components/Contact";
import Settings from './Components/Settings'
import Logout from "./Components/Logout";

const Navbar = () => {
    return (
        <div >
            <Sidebar>
                <NavLink to='/profile' >erfdf</NavLink>
                <NavLink to='/profile' >dfdfgd</NavLink>
                <NavLink to='/notification'  ></NavLink>
                <NavLink to='/friend'  ></NavLink>
                <NavLink to='/contact' ></NavLink>
                <NavLink to='/setting' ></NavLink>
                <NavLink to='/logout'  ></NavLink>
            </Sidebar>
        </div>
    );
};

export default Navbar;