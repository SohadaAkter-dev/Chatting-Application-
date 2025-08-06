import { NavLink, useNavigate } from "react-router-dom";
import { IoMdLogOut } from "react-icons/io";
import { getAuth, signOut } from "firebase/auth";
import { useDispatch } from "react-redux";
import { userLoginInfo } from "../Slice/userSlice";
const SeconNav = () => {
    const dispatch= useDispatch();
    const navigate = useNavigate();
    const handleLogout = ()=>{
        const auth = getAuth(); 
        signOut(auth).then(() => {
            dispatch(userLoginInfo(null));
            localStorage.removeItem("user");
            navigate("/")
            // Sign-out successful.
          }).catch((error) => {
            // An error happened.
          });
    }
    return (
        <div>
            <div id="SeconNav" >
            <div  className="sidebar"> 
            </div>
                <div className="menu-item flex justify-between"> 
                <NavLink className="link" activeclassName='active' to='/block/' >   <div className="one">Block</div></NavLink> 

                <NavLink onClick={handleLogout} className="link flex items-center gap-1" activeclassName='active' to='/'><IoMdLogOut   className="icon"/><div  className="one">Logout</div></NavLink> 
                </div>
            </div>
        </div>
    );
};

export default SeconNav;