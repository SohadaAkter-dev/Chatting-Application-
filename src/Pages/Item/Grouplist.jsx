import { getDatabase, onValue, push, ref, remove, set } from "firebase/database"; 
import { useEffect, useState } from "react";
import { IoIosCreate } from "react-icons/io";
import { MdCancelPresentation } from "react-icons/md";
import { useSelector } from "react-redux";
import { FaCircleInfo } from "react-icons/fa6";
import { FaArrowAltCircleLeft } from "react-icons/fa"; 



const Grouplist = () => {
  const data = useSelector((state)=> (state.userLoginInfo.userInfo));
  const db = getDatabase();
  const [show,setShow]= useState(false);
  const [info,setInfo]= useState(false);
  const [groupRequest,setGroupRequest]= useState(false);
  const [groupMembers,setGroupMembers]= useState(false);
  const [groupMembersRequest,setGroupMembersRequest]= useState([]);
  const [groupList,setGroupList]= useState([]);
  const [groupJoin,setGroupJoin]= useState([]); 
  const [groupName,setGroupName]= useState("");
  const [groupTag,setGroupTag]= useState("");
  const [loading,setLoading]= useState(false);
  const handleGroupName=(e)=>{
  setGroupName(e.target.value)
  }
  const handleGroupTag=(e)=>{
  setGroupTag(e.target.value)
  }
  const handleGroupCreat=()=>{
   if(groupName && groupTag){
    setLoading(true);
    set(push(ref(db,"group")),{
      groupName: groupName,
      tagName: groupTag,
      adminName: data.displayName,
      adminId: data.uid
    }).then(()=>{
      setLoading(false);
      setShow(false);
      setGroupName("");
      setGroupTag("");
    })
   }
   else{
    alert("please enter Group name & tag name")
   }

  }

  // get group list start
  useEffect(()=>{
    const groupRef = ref(db,"group")
    onValue(groupRef,(snapshot)=>{
      let list=[]
      snapshot.forEach((item)=>{
        if(data.uid === item.val().adminId){
          list.push({...item.val(),key:item.key})
        }
      })
      setGroupList(list)
    })
  },[])
  // get group list end

  // group delete
  const handleGroupDelete=(item)=>{
   remove(ref(db,"group/"+item.key))
  }
  // group delete
  // group info
  const handleInfo=()=>{
    setInfo(true)
  } 
  // group member resquest
  const handleGroupAccept=(item)=>{
    set(push(ref(db,"groupMembers")),{
      groupId: item.groupId,
      groupName: item.groupName,
      adminId: item.adminId,
      adminName: item.adminName,
      userId: item.userId,
      userName: item.userName
    }).then(()=>{
      remove(ref(db,"groupJoin/"+item.key))
    })
  }
  // group member resquest
  // group join request
  const handleGroupRequest=(group)=>{
    setGroupRequest(true)
    const groupRequestRef = ref(db,"groupJoin")
    onValue(groupRequestRef,(snapshot)=>{
      let list=[]
      snapshot.forEach((item)=>{
        if(data.uid == item.val().adminId && item.val().groupId == group.key){
          list.push({...item.val(),key:item.key})
        }
      })
      setGroupJoin(list)
    })
    console.log(groupJoin)
  }  
  const handleGroupMembers=(group)=>{
    setGroupMembers(true)
    const groupMembersRef = ref(db,"groupMembers")
    onValue(groupMembersRef,(snapshot)=>{
      let list=[]
      snapshot.forEach((item)=>{
        if(data.uid == group.adminId && item.val().groupId == group.key){
          list.push({...item.val(),key:item.key})
        }
      })
      setGroupMembersRequest(list)
    })
    console.log(groupMembersRequest)
  }  
  // group join request
    return ( 
        <div>
            <div className="list">
            <div className="list-header flex justify-between">
              {
                groupMembers?
                <h1>Group Members: {groupMembersRequest.length}</h1> 
                :
                groupRequest?
                <h1>Group Request: {groupJoin.length}</h1> 
                :
                info?
                <h1>Information</h1>
                :
                <h1>My Groups: {groupList.length}</h1> 
              }
            {
              show?
              <div onClick={()=>{setShow(!show), setLoading(false)}} className="create cursor-pointer text-red">
              <MdCancelPresentation />
              </div>
              :
              <>
              {
                groupMembers?
                <button onClick={()=>setGroupMembers(false)} className="button font-[40px]"><FaArrowAltCircleLeft />
                </button> 
                :
                groupRequest? 
                <button onClick={()=>setGroupRequest(false)} className="button  font-[40px]"><FaArrowAltCircleLeft />
                </button> 
                :
                info?
                <button onClick={()=>setInfo(false)} className="button font-[40px]"><FaArrowAltCircleLeft />
                </button> 
                :
                <div onClick={()=>setShow(!show)} className="create cursor-pointer">
              <IoIosCreate />
              </div>
              }
              </>
            } 
            </div>
          {
            show?
            <div className="bg-primary p-6 rounded-lg">
              <input name="groupName" onChange={handleGroupName}  className="block w-full border-2 rounded-lg mb-2" type="text" placeholder="Group Name" />
              <input name="groupTag" onChange={handleGroupTag}  className="block w-full border-2 rounded-lg mb-2" type="text" placeholder="Tag Name" />
              {
                loading?

                <div onClick={handleGroupCreat} className="button5">loading...</div>
                :
                <div onClick={handleGroupCreat} className="button5">Create</div>
              }
            </div>
            :
            groupRequest? 
            groupJoin.map(item=>{
              return(
                <div key={item.key} className="listitem ">
              <div className="listdetails">
                <div className="img"> 
                <img src="/images/profile1.jpg" alt="" />
                </div>
                <div className="listText text-start">
                    <div><h1>{item.userName}</h1></div> 
                </div>
              </div>
              <div className="flex gap-2">
              <div> <button onClick={()=>handleGroupAccept(item)} className="button1 bg-fifth text-white">Accept
             </button></div>
              <div> <button  className="button1 bg-fifth text-white">Delete
             </button></div>
              </div>
              </div>
              )
            })
            :
            groupMembers?
            (
              groupMembersRequest.map(item=>{
                return(
                  <div key={item.key} className="listitem ">
              <div className="listdetails">
                <div className="img"> 
                <img src="/images/profile1.jpg" alt="" />
                </div>
                <div className="listText text-start">
                    <div><h1>{item.userName}</h1></div> 
                </div>
              </div>
              <div className="flex gap-2">
              <div> <button onClick={()=>handleGroupAccept(item)} className="button1 bg-fifth text-white">Remove
             </button></div> 
              </div>
              </div>
                )
              })
            )
           :
           (
             groupList.map(group=>{
               return(  
                info?
                <>
                <div className="bg-secondary py-1 mt-4 rounded-lg"> 
                <div className="grid mt-2"> 
                <button onClick={()=> handleGroupRequest(group)} className="text-[18px] m-2 hover:bg-white p-1 font-medium rounded-lg">Group Request</button> 
                <button onClick={()=> handleGroupMembers(group)} className="text-[18px] m-2 hover:bg-white p-1 font-medium rounded-lg">Members</button>
                </div>
                </div>
                </>
                :
                <>
                {
             <div key={group.key} className="listitem ">
             <div className="listdetails">
               <div className="img"> 
               <img src="/images/profile1.jpg" alt="" />
               </div>
               <div className="listText text-start">
                   <div><h1>{group.groupName}</h1></div>
                   <div><p>{group.tagName}</p></div>
               </div>
             </div>
             <div className="flex gap-2">
             <div> <button onClick={()=>handleGroupDelete(group)} className="button1 bg-fifth text-white">Delete
            </button></div>
             {
               setInfo?
               <div> <button onClick={()=>handleInfo(group)} className="button1 text-[20px]"><FaCircleInfo />
            </button></div>
               :
               <div> <button onClick={()=>handleInfo(group)} className="button1 text-[20px]">back
            </button></div>
             }
             </div>
             </div>
            }
             </>
              )
            })
           ) 
          } 
        </div>
        </div> 
    );
};


export default Grouplist;