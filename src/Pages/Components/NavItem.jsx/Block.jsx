import React, { useEffect } from 'react';
import SideMenu from '../../SideMenu'; 
import { NavLink, useNavigate } from 'react-router-dom';
import SeconNav from '../../SeconNav';
import Blocklist from '../../Item/Blocklist';
import { useSelector } from 'react-redux';

const Block = () => {
  const navigate = useNavigate()
  const data = useSelector((state)=> (state.userLoginInfo.userInfo));

  useEffect(()=>{
      if(!data){
          navigate('/')
      }
  },[])
    return (
        <div className=' block flex'>
            <SideMenu></SideMenu>
            <div className="settingNav w-[100%]">   
            <div className="setNav ">
            <SeconNav></SeconNav>
          </div>
              <div className="blockitem">
                <Blocklist></Blocklist>
              </div>
            </div>
        </div>
    );
};

export default Block;