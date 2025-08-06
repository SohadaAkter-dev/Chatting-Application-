import { useNavigate } from "react-router-dom";
import SideMenu from "../SideMenu";
import { useSelector } from "react-redux";
import { useEffect } from "react";
import ChatList from "../Item/ChatList";
import Friend from "./Friend";
import FriendList from "../Item/FriendList";
import Grouplist from "../Item/Grouplist";

 
const Chat = () => {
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
             <div className="chat">
             <div className="h-[550px] shadow-lg p-5 rounded-lg w-[42%]">
             <div className="group "><Grouplist></Grouplist></div>
             <div className="friend block "><FriendList></FriendList></div>
             </div>
             <div className=" w-[55%]">
                <ChatList></ChatList>
             </div>
             </div>
        </div>
    );
};

export default Chat;