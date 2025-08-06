import { useNavigate } from "react-router-dom"; 
import SideMenu from "../SideMenu";
import SeconNav from "../SeconNav";
import { useSelector } from "react-redux";
import { useEffect } from "react";

const settings = () => {
  const navigate = useNavigate()
  const data = useSelector((state)=> (state.userLoginInfo.userInfo));

  useEffect(()=>{
      if(!data){
          navigate('/')
      }
  },[])
    return (
        <div className="settings">
            <div>
            <SideMenu></SideMenu>
            </div> 
          <div className="setNav w-[100%] ">
            <SeconNav></SeconNav>
          </div>
        </div>
    );
};

export default settings;