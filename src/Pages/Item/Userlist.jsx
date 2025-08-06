import { BsThreeDots } from "react-icons/bs"; 
import { getDatabase, ref, onValue, push, set } from "firebase/database";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import ProfilePicture from "../Database/ProfilePicture";  
const Userlist = () => {
  const db = getDatabase();
  const [userList,setUserList] = useState([]);
  const [friendRequestList,setFriendRequestList] = useState([]);
  const [friendList,setFriendList] = useState([]);
  const [blockList,setBlockList] = useState([]);
  console.log(friendRequestList);
  console.log(userList);
  const data = useSelector((state)=> (state.userLoginInfo.userInfo));
  console.log(data)
  // get all user from database start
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
  // get all user from database end
// send friend request start
const handleFriendRequest =(item) =>{ 
  set(push(ref(db,"frindRequest")),{
    senderId: data.uid,
    senderName: data.displayName,
    receiverId: item.id,
    receiverName: item.username})
}
useEffect(()=>{
  const friendRequestRef = ref(db,'frindRequest')
  onValue(friendRequestRef,(snapshot)=>{
    let friendRequest=[]
    snapshot.forEach((item)=>{
      friendRequest.push(item.val().receiverId + item.val().senderId)
    })
    setFriendRequestList(friendRequest)
  })
},[])

// accept friend request
useEffect(()=>{
  const friendListRef = ref(db,'friend')
  onValue(friendListRef,(snapshot)=>{
    let friendList=[]
    snapshot.forEach((item)=>{
      friendList.push(item.val().receiverId + item.val().senderId)
    })
    setFriendList(friendList)
  })
},[])

// accept friend request
// send friend request end

// block
useEffect(()=>{
  const blockListRef = ref(db,"block");
  onValue(blockListRef,(snapshot)=>{
    let blockList=[];
    snapshot.forEach((item)=>{
      if(data.uid == item.val().blockById){
        blockList.push({
        id: item.key,
        block: item.val().block,
        blockId: item.val().blockId,
        });
      }
      else{
        blockList.push({
          id: item.key,
          blockBy: item.val().blockBy,
          blockById: item.val().blockById,
          });
      }
    });
    setBlockList(blockList);
  });
},[]);

    return (
        <div className="Suggest">
                 <div className="list">
            <div className="list-header flex justify-between">
            <h1>User List</h1>
            <BsThreeDots />
            </div>

      {
        userList.map((item)=>{
          return(
          <div key={item.id} className="listitem">
          <div className="listdetails">
           <ProfilePicture item={item}></ProfilePicture>
            <div className="listText text-start">
                <div><h1> {item.username}</h1></div>
                <div><p>{item.email}</p></div>
            </div>
          </div> 
          {
            friendList.includes(item.id+data.uid)|| friendList.includes(data.uid+item.id)?
            <div className="list-btn "> 
            <div>
            <button className="button4"> Friend</button>  
            </div> 
          </div>
          :
       <>
       {
         friendRequestList.includes(data.uid+item.id)?
         <div className="list-btn w-[200px]">  
         <div className="button4">Accept</div>
       <div><button  className="button2">Remove</button></div>
       </div>
       :
        <>
     { 
      friendRequestList.includes(item.id+data.uid)?
      <div className="list-btn w-[200px]">  
      <div className="button4">Request Send</div>
      <div><button  className="button2">Cancel</button></div>
      </div>
      : <div className="list-btn w-[200px]"> 
      <div>
      <button onClick={()=> handleFriendRequest(item)} className="button1">Add Friend</button>  
      </div>
      <div><button className="button2">Remove</button></div>
      </div> 
    }
    </>
       } 
       </>
          } 
               
          </div>  

          )
        })
      }
        </div>
        </div>
    );
};

export default Userlist;