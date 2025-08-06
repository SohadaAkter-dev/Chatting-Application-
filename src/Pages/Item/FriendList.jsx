import { BsThreeDots } from "react-icons/bs"; 
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { getDatabase, onValue,ref,push, set, remove } from "firebase/database"; 
import ProfilePictureRequest from "../Database/ProfilePictureRequest";  
import { activeChat } from "../../Slice/activeChatSlice";
const FriendList = () => {
  // get data from database
  const db = getDatabase(); 
  const dispatch =useDispatch()
  const [userList,setUserList] = useState([]);
  const data = useSelector((state)=> (state.userLoginInfo.userInfo));
  const[List,setList]=useState([]);
  console.log(List)

  useEffect(()=>{
    const userRef = ref(db,"users");
    let list=[]
    onValue(userRef,(snapshot)=>{
      snapshot.forEach((item)=>{
        if(data.uid !== item.key){
          
          list.push({...item.val(),id:item.key})
        }
      });
      setUserList(list);
    })
  },[]);
// usrr end

  useEffect(()=>{
  const friendRef = ref(db,"friend/");
  onValue(friendRef,(snapshot)=>{
  let friendRequest=[]
  snapshot.forEach((item)=>{
    if(data.uid == item.val().receiverId||data.uid==item.val().senderId){
      friendRequest.push({...item.val(), key: item.key})
    }
  })
  setList(friendRequest)
})
},[])
// get data from database
// block start
const handleBlock= (item)=>{
 if(data.uid == item.senderId){
  set(push(ref(db,"block")),{
    block: item.receiverName,
    blockId: item.receiverId,
    blockBy: item.senderName,
    blockById: item.senderId
  }).then(()=>{
    remove(ref(db,"friend/" +item.key))
    remove(ref(db,"users/" +item.key))
  })
} 
else{
  set(push(ref(db,"block")),{
    block: item.senderName,
    blockId: item.senderId,
    blockBy: item.receiverName,
    blockById: item.receiverId
  }).then(()=>{
    remove(ref(db,"friend/", +item.key))
    remove(ref(db,"users/" +item.key))
  })
}
}
// friend msg start
const handleFriendMsg=(item)=>{
  if(item.receiverId==data.uid){
  dispatch(activeChat({status:"single",id:item.senderId,name:item.senderName}))
  localStorage.setItem("activeFriend",JSON.stringify({status:"single",id:item.senderId,name:item.senderName}))
  }
  else{
  dispatch(activeChat({status:"single",id:item.receiverId,name:item.receiverName}))
  localStorage.setItem("activeFriend",JSON.stringify({status:"single",id:item.receiverId,name:item.receiverName}))
  }
}
// friend msg end
// block end
    return (
        <div className="list">
            <div className="list-header flex justify-between">
            <h1>My Friends {List.length}</h1>
            <BsThreeDots />
            </div>
            {
              List.map((item,i)=>{
                return(

          <div  onClick={()=>handleFriendMsg(item)} key={i} className="listitem ">
          <div className="listdetails">
            <div className="img">
                {
                  data.uid==item.senderId ? 
                  <h1>{item.receiverName}</h1>
                  :   
                  <ProfilePictureRequest item={item}></ProfilePictureRequest>
                }
            </div>
            <div className="listText text-start">
                <div>  
                {
                  data.uid==item.senderId?
                  <h1>{item.receiverName}</h1>
                  :
                  <h1>{item.senderName}</h1>
                }
                 </div>
                <div><p>Hello..</p></div>
            </div>
          </div>
          <div className="list-btn">
          <div> <button className="button1">Unfriend</button></div>
          <div> <button onClick={()=> handleBlock(item)} className="button2">Block</button></div>
          </div>
          </div>  
                )
              })
            }
        </div>
    );
};

export default FriendList;