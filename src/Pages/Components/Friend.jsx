import SideMenu from "../SideMenu";
import Request from "../Item/Request";
import { useEffect } from "react";
import { Navigate } from "react-router-dom"; 
import { useSelector } from "react-redux";
const Friend = () => {
   


    const data = useSelector((state)=> (state.userLoginInfo.userInfo)); 
    useEffect(()=>{
        if(!data){
            Navigate('/')
        }
    },[])
    return (
        <div className="friend">
            <SideMenu></SideMenu>
            <div className="friend-item">
                <div className="listItem">
                     <Request></Request>
                </div> 
            </div> 
        </div>
    );
};

export default Friend;