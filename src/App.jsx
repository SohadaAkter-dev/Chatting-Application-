import {Route, Routes } from 'react-router-dom' 
import './App.css'   
import Profile from './Pages/Components/Profile'
import Chat from './Pages/Components/Chat'
import Notification from './Pages/Components/Notification'
import Friend from './Pages/Components/Friend'  
import Settings from './Pages/Components/Settings'  
import Login from './Pages/Login'
import Registration from './Pages/Registration'  
import Suggest from './Pages/Components/Suggest' 
import Block from './Pages/Components/NavItem.jsx/Block'
import Error from './Pages/Error'
function App() { 
  return (
    <>  
     <Routes> 
      <Route path="/profile" element={<Profile/>} />
      <Route path="/chat" element={<Chat/>} />
      <Route path="/notification" element={<Notification/>} />
      <Route path="/friend" element={<Friend/>} />
      <Route path="/suggestions" element={<Suggest/>} />
      <Route path="/setting" element={<Settings/>} /> 
      <Route path="/" element={<Login/>} />
      <Route path="/registration" element={<Registration/>} /> 
      <Route path='/block/' element={<Block/>}></Route>
      <Route path='*' element={<Error/>}></Route>
     </Routes>   
        
    </> 
  )
}

export default App
