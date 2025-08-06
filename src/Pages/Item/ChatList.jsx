import { IoMdSend } from "react-icons/io";
import { FaCamera } from "react-icons/fa";
import { BsFillEmojiSmileFill } from "react-icons/bs";
import ModalImage from "react-modal-image";
import { useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { getDatabase, onValue, push, ref, set } from "firebase/database";
import EmojiPicker from 'emoji-picker-react'; 

const ChatList = () => {
    const data = useSelector((state)=> (state.userLoginInfo.userInfo));
    const activeChatdata = useSelector((state)=>(state.activeChatSlice)); 
    const db = getDatabase();
    const[emojiOpen,setEmojiOpen] = useState(false); 
    const[msg,setMsg] = useState("");
    const[image,setImage] = useState("");
    const[msgList,setMsgList] = useState([]);
    const[imageList,setImageList] = useState([]);
    console.log(msgList) 
    


    // send msg start
    const handleMsgSend =()=>{  
        if(activeChatdata.active?.status=="single"){
        set(push(ref(db,"singleMsg")),{
        whoSendId: data.uid,
        whoSendName: data.displayName,
        whoReceiverId: activeChatdata.active.id,
        whoReceiverName: activeChatdata.active.name,
        msg: msg,  
        image: image,
        date: `${new Date().getFullYear()}-${new Date().getMonth() +1}-${new Date().getDate()} ${new Date().getHours() %12}:${new Date().getMinutes()}${new Date().getHours()>=12?"PM":"AM"}`
    })
    .then(()=>{
            setEmojiOpen(false)
            setMsg("")
            console.log("done")
        })
        .catch((err)=>{
            console.log(err)
        }) 
        }
        else{
            console.log("group")
        }
    }
    const sendemoji = ()=>{
        setEmojiOpen((prev)=> !prev)
    } 
    const addEmoji=(e)=>{
        const add= e.unified.split("_");
        const codeArray =[];
        add.forEach((el)=>codeArray.push("0x"+el));
        let emoji = String.fromCodePoint(...codeArray);
        setMsg(msg + emoji);
    }
    const handleimg=(e)=>{
     const files = (URL.createObjectURL(e.target.files[0]));
     if(files){
        const tempImages =[]
        for(let i=0; i<files.length;i++){ 
            const img ={ 
            origin:files[i].name,
            filename: data.id+ "-"+files[i].name,
            files: files[i]
            }
            tempImages.push(img)
        }
        setImage(tempImages);
     }
    }
    console.log(image)
    // send msg end

    useEffect(()=>{
        onValue(ref(db,"singleMsg"),(snapshot)=>{
            let list=[];
            snapshot.forEach((item)=>{
             if(item.val().whoSendId==data.uid && item.val().whoReceiverId==activeChatdata.active.id || item.val().whoReceiverId==data.uid && item.val().whoSendId==activeChatdata.active.id){
                list.push(item.val());
             }
            });
            setMsgList(list);  
        });
    },[activeChatdata.active.id]) 

    return (
        <div className='relative h-[550px] overflow-y-scroll  rounded-lg shadow-lg border-2 border-primary px-5'>
            <div className="sticky bg-white left-0 top-[0px] flex gap-2 items-center border-b pb-2 p-2 border-b-secondary">
                <div className='h-[50px] w-[50px] rounded-full bg-primary'></div>
                <div className="text-xl text-primary font-bold">{activeChatdata.active.name}</div>
            </div>
            {
                activeChatdata.active.status=="single"?
                msgList.map((item)=>{
            return(
                item.whoSendId==data.uid? 
                <div className="w-full">
             <div className="px-4 py-1 mt-2 text-[18px] flex flex-row-reverse inline-block">
            <p className="p-2 bg-primary text-white rounded-tl-lg rounded-bl-lg rounded-tr-lg  	
            ">{item.msg}</p>
             <p className="flex flex-row-reverse px-4">{item.date}</p>
             </div>
             </div>
            : 
            <div className="w-full">
            <div className="px-4 py-1 mt-2 text-[18px]  inline-block">
            <p className="p-2 bg-gray-200 rounded-br-lg rounded-bl-lg rounded-tr-lg">{item.msg}</p>
            <p>{item.date}</p>
            </div>
            </div> 
              
            )
                })
                :
                <h1>group</h1>
            }
            
            { 
                imageList.map((item)=>{
                    return(
                        item.whoSendId==data.uid?
                    <div className="border-4 border-gray-200 inline-block rounded-br-lg rounded-bl-lg rounded-tr-lg mr-[4%]"> 
                    {/* <ModalImage className="h-[300px]"
                    small={item.image}
                    large={item.image}
                    alt="Hello World!"
                    /> */}
                    <img src={item.image} alt="" />
                    </div> 
                    : 
                    <div className="flex justify-end">
                    <div className="inline-block border-4 border-primary  rounded-tl-lg rounded-bl-lg rounded-tr-lg"> 
                    <ModalImage className="h-[300px]"
                    small={"/images/profile1.jpg"}
                    large={"/images/profile1.jpg"}
                    alt="Hello World!"
                    />
                    </div>
                    </div>  
                    )
                    }) 
            }


            {
                emojiOpen?
                <EmojiPicker emojiStyle="facebook" onEmojiClick={addEmoji}fixed width={270} height={400} className=" mt-[-90%]  ml-[43%] fixed"/> 
                :
                console.log("none")
            }
            <div className='sticky w-full bg-white flex justify-between left-0 bottom-0 py-5'>
            <div className="flex justify-between items-center gap-6 w-full rounded-md "> 
            <input onChange={(e)=>setMsg(e.target.value)} value={msg} type="text" className='border relative border-secondary w-full rounded-lg p-2 outline-none' placeholder='Type a massage...' /> 
            </div>
            <div className="flex mt-[8px]">
            <div>
            <label htmlFor="uploadImg">
            < FaCamera className="text-secondary text-2xl absolute right-[70px] cursor-pointer"/>
            </label>
            <input onChange={handleimg}  type="file" id="uploadImg"  multiple style={{display:"none"}}/>
            </div> 
            <div>
            <BsFillEmojiSmileFill onClick={sendemoji}
            className="text-secondary text-2xl absolute right-[40px] cursor-pointer"/> 
            </div>
            </div>  
            <div>
            <button onClick={handleMsgSend}className="text-[30px] text-primary "><IoMdSend /></button>
            </div>  
            </div>
        </div>
    );
};

export default ChatList;