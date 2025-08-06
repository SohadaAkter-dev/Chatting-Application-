import { BsThreeDots } from "react-icons/bs";
import { getDatabase, ref, onValue, remove, set, push } from "firebase/database"; 
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import ProfilePictureRequest from "../Database/ProfilePictureRequest";
const Request = () => {
  const db = getDatabase(); 
  const [friendRequestList,setFriendRequestList] = useState([]);
  const[show,setShow] =useState(false);
  console.log(friendRequestList); 
  const data = useSelector((state)=> (state.userLoginInfo.userInfo));
  console.log(data)
// cancel request
const handleCancelRequest =(item)=>{
  remove(ref(db,"frindRequest/"+item.id))
}
// cancel request
// accecpt request
const handleAcceptRequest = (item)=>{
  set(push(ref(db,"friend")),{...item})
  .then(()=>{
    remove(ref(db,"frindRequest/"+item.id))
  })
}
// accecpt request
  useEffect(()=>{
    const friendRequestRef = ref(db,"frindRequest");
    onValue(friendRequestRef,(snapshot)=>{
    let friendRequest=[]
    snapshot.forEach((item)=>{
      if(item.val().receiverId === data.uid){
        friendRequest.push({...item.val(), id: item.key})
      }
    })
    setFriendRequestList(friendRequest)
  })
  },[]);
    return (
        <div className="request">
            <div className="list">
            <div className="list-header flex justify-between">
            <h1>Friends Request {friendRequestList.length}</h1>
            <BsThreeDots />
            </div>
            {
              friendRequestList.map((item,i)=>{
                return(
                  
                  <div key={i} className="listitem relative">
                    {
                     show&&
                     <div className="popup-btn">
                       <h2>Cancle Request For {item.senderName}?</h2>
                     <button onClick={()=>handleCancelRequest(item)} className="button1 mr-2  mb-5">Yes</button>
                     <button onClick={()=>setShow(false)} className="button2">No</button>
                   </div>
                    }
                  <div className="listdetails">
                    <div className="img">  
                      <ProfilePictureRequest item={item}></ProfilePictureRequest>
                    </div>
                    <div className="listText text-start">
                        <div><h1> {item.senderName}</h1></div>
                        <div><p>Hello..</p></div>
                    </div>
                  </div>
                  <div className="list-btn">
                  <div> <button onClick={()=> handleAcceptRequest(item)} className="button1">Accept</button></div>
                  <div> <button onClick={()=>setShow(true)} className="button2">Remove</button></div>
                  </div>
                  </div>  
                )
              })
            }
        </div>
        </div>
    );
};

export default Request;