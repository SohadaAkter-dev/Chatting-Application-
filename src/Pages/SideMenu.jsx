import { NavLink, Navigate } from "react-router-dom";
import { CgProfile } from "react-icons/cg"; 
import { FaRegMoon } from "react-icons/fa";
import { IoNotificationsCircleOutline } from "react-icons/io5";
import { PiWechatLogoDuotone } from "react-icons/pi";
import { LiaUserFriendsSolid } from "react-icons/lia";
import { MdOutlineSettings } from "react-icons/md"; 
import { TiContacts } from "react-icons/ti";  
import { useSelector } from "react-redux";
import { useEffect } from "react";

const SideMenu = () => {
    const data = useSelector((state)=> (state.userLoginInfo.userInfo)); 
    // useEffect(()=>{
    //     if(!data){
    //         Navigate('/')
    //     }
    // },[])
    return (
        <div>
            <div id="sidemenu" >
            <div  className="sidebar">
            <div className="logo">
                    <img src={data.photoURL} alt="profile" />
                </div>
                <div className="bars"> 
                <FaRegMoon />
                </div>
            </div>
                <div className="menu-item"> 
                <NavLink className="link" activeclassName='active' to='/profile' ><CgProfile className="icon"/> <div className="one">Profile</div></NavLink>

                <NavLink className="link" activeclassName='active' to='/chat'><PiWechatLogoDuotone className="icon"/><div  className="one">Chats</div></NavLink>

                <NavLink className="link" activeclassName='active' to='/notification'><IoNotificationsCircleOutline className="icon"/><div  className="one">Notification</div></NavLink>

                <NavLink className="link" activeclassName='active' to='/friend'><LiaUserFriendsSolid className="icon"/><div className="one">Friend Request</div></NavLink>

                <NavLink className="link" activeclassName='active' to='/suggestions'><TiContacts  className="icon"/><div className="one">Suggestions</div></NavLink>

                <NavLink className="link" activeclassName='active' to='/setting'><MdOutlineSettings  className="icon"/><div className="one">Settings</div></NavLink>

                {/* <NavLink className="link" activeclassName='active' to='/logout'><IoMdLogOut   className="icon"/><div  className="one">Logout</div></NavLink> */}
                </div>
            </div>
        </div>
    );
};

export default SideMenu;