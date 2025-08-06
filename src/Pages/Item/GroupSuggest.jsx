import { getDatabase, onValue, push, ref, set } from "firebase/database";
import { useEffect, useState } from "react";
import { BsThreeDots } from "react-icons/bs";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";

const GroupSuggest = () => {
  const data = useSelector((state)=> (state.userLoginInfo.userInfo));
  const db = getDatabase();
  const [groupSuggest,setGroupSuggest]= useState([]);
  useEffect(()=>{
    const groupRef = ref(db,"group")
    onValue(groupRef,(snapshot)=>{
      let list=[]
      snapshot.forEach((item)=>{
        if(data.uid != item.val().adminId){
          list.push({...item.val(),key:item.key})
        }
      })
      setGroupSuggest(list)
    })
  },[])
  // group join
  const handleJoin=(item)=>{
   set(push(ref(db,"groupJoin")),{
    groupId: item.key,
    groupName: item.groupName,
    adminId: item.adminId,
    adminName: item.adminName,
    userId: data.uid,
    userName: data.displayName,
    tagName: item.tagName
   }).then(()=>{
    toast.success(`${item.groupName} join send`);
   })
  }
    return (
        <div className="groupSuggest">
         <div className="list">
            <div className="list-header flex justify-between">
            <h1>Group List</h1>
            <BsThreeDots />
            </div>
          {
            groupSuggest.map(item=>{
              return(
                <div key={item.key} className="listitem ">
          <div className="listdetails">
            <div className="img"> 
            <img src="/images/profile1.jpg" alt="" />
            </div>
            <div className="listText text-start">
                <div><h1> {item.groupName}</h1></div>
                <div><p>{item.tagName}</p></div>
            </div>
          </div>
          <div className="list-btn">
          <div> <button onClick={()=>handleJoin(item)} className="button1">Join</button></div>
          <div> <button className="button2">Remove</button></div>
          </div>
          </div> 
              )
            })
          } 
        </div>
        </div>
    );
};

export default GroupSuggest;