import { getDatabase, onValue, push, ref, remove, set } from "firebase/database";
import { useEffect, useState } from "react";
import { BsThreeDots } from "react-icons/bs";
import { useSelector } from "react-redux";
const Blocklist = () => {
  const db = getDatabase(); 
  const data = useSelector((state)=> (state.userLoginInfo.userInfo));
  const[blockList,setBlockList]=useState([]);
  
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
  const handleUnblock = (item)=>{
    set(push(ref(db,"user")),{
      senderName: item.block,
      senderId: item.blockId,
      receiverId: data.uid,
      receiverName: data.displayName,
    }).then(()=>{
      remove(ref(db,"block/"+item.id))  
    }) 
  }
    return (
        <div className="blocklis">
             <div className="list">
            <div className="list-header flex justify-between">
            <h1>My Groups</h1>
            <BsThreeDots />
            </div>
          {
            blockList.map((item)=>{
              return(
                <div key={item} className="listitem ">
          <div className="listdetails">
            <div className="img"> 
            {item.block?item.block:item.blockBy}
            </div>
            <div className="listText text-start">
                <div><h1>{item.block?item.block:item.blockBy}</h1></div>
                <div><p>Hello..</p></div>
            </div>
          </div>
          {
            item.block?
            <div> <button onClick={()=>handleUnblock(item)} className="button1">Unblock</button></div>
            :
            <div> <button className="button1">Blocked</button></div>
          }
          </div>
              )
            })
          }  
        </div>
        </div>
    );
};

export default Blocklist;