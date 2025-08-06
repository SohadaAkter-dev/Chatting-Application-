import { useNavigate } from "react-router-dom";
import SideMenu from "../SideMenu";
import { useSelector } from "react-redux";
import { useEffect } from "react";

const Notification = () => {
    const navigate = useNavigate()
    const data = useSelector((state)=> (state.userLoginInfo.userInfo));

    useEffect(()=>{
        if(!data){
            navigate('/')
        }
    },[])
    return (
        <div className="flex">
        <SideMenu></SideMenu>
        <h1>this is notification page</h1> 
    </div>
    );
};

export default Notification;