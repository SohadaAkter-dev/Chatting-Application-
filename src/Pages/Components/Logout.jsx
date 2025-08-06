import React, { useEffect } from 'react';
import SideMenu from '../SideMenu';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

const Logout = () => {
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
            <h1>this is logout page</h1> 
        </div>
    );
};

export default Logout;