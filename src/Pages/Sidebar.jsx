import { CgProfile } from "react-icons/cg"; 
import { FaBarsStaggered } from "react-icons/fa6";
import { IoNotificationsCircleOutline } from "react-icons/io5";
import { PiWechatLogoDuotone } from "react-icons/pi";
import { LiaUserFriendsSolid } from "react-icons/lia";
import { MdOutlineSettings } from "react-icons/md";
import { IoMdLogOut } from "react-icons/io";
import { NavLink } from "react-router-dom";  
import { useState } from "react";
import Profile from "./Components/Profile";

const Sidebar = ({children}) => {
    const[isOpen,setIsOpen]= useState(false);
    const toggle = ()=> setIsOpen (!isOpen);
    const menuItem =[
        {
            path:'/profile',
            name:'Profile',
            icon:<CgProfile />, 
        },
        {
            path:'/chat',
            name:'Chat',
            icon:<PiWechatLogoDuotone />
        },
        {
            path:'/notification',
            name:'Notification',
            icon:<IoNotificationsCircleOutline />
        },
        {
            path:'/friend',
            name:'Friend Request',
            icon:<LiaUserFriendsSolid />
        },
        {
            path:'/setting',
            name:'Settings',
            icon:<MdOutlineSettings />
        },
        {
            path:'/logout',
            name:'Logout',
            icon:<IoMdLogOut />
        },
    ]
    return (
        <div id="sideMenu">
            <div style={{width: isOpen? "220px" :"60px"}} className="sidebar">
                <div style={{display: isOpen? "flex" :"block"}} className="top-section">
                    <h1 className="logo"><img style={{width: isOpen? "100px" :"50px",height: isOpen? "100px" :"50px",marginLeft: isOpen? "0px" :"-5px",marginTop: isOpen? "0px" :"-10px"}}src="../../images/TextTwist.png" alt="" /></h1>
                    <div style={{marginLeft: isOpen? "0px" :"8px",marginTop: isOpen? "0px" :"-35px",marginBottom: isOpen? "0px" :"20px"}}className="bars">
                    <FaBarsStaggered onClick={toggle}/>
                    </div>
                </div>
                {
                    menuItem.map((route)=>(
                        <NavLink to={route.path} key={route.name} className='link' activeclassName='active'>
                            <div style={{marginLeft: isOpen? "0px" :"-3px"}} className="icon">{route.icon}</div>
                            <div style={{display: isOpen? "block" :"none"}}className="link-text">{route.name}</div>
                        </NavLink>
                    ))
                }
            </div>
            <main>{children}</main>
        </div>
    );
};

export default Sidebar;