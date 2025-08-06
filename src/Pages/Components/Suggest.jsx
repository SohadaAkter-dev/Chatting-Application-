import { useNavigate } from "react-router-dom";
import GroupSuggest from "../Item/GroupSuggest"; 
import Userlist from "../Item/Userlist";
import SideMenu from "../SideMenu";
import { useSelector } from "react-redux";
import { useEffect } from "react";

const Suggest = () => {
    const navigate = useNavigate()
    const data = useSelector((state)=> (state.userLoginInfo.userInfo));

    useEffect(()=>{
        if(!data){
            navigate('/')
        }
    },[])
    return (
        <div className="suggest">
            <SideMenu></SideMenu>
            <div className="suggest-item ">
                <div className="listItem">
                     <Userlist></Userlist>
                </div>
                <div className="listItem"><GroupSuggest></GroupSuggest></div>
            </div>
        </div>
    );
};

export default Suggest;