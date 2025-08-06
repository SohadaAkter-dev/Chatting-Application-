import { getDownloadURL, getStorage, ref, uploadString } from "firebase/storage";
import { useEffect, useState } from "react";

const ProfilePictureReceiver = ({item}) => {
    const storage = getStorage();
    const[image,setImage] = useState('');
    const profilePictureRef = ref(storage,item.receiverId);

    useEffect(()=>{
     getDownloadURL(profilePictureRef)
     .then((url) =>{
        setImage(url);
     })
        .catch((error) =>{
            console.log(error);
        }) 
    },[item.receiverId]); 
    return (
        <>
         <div className="img relative"> 
         {
             image?
             <img src={image} alt="" /> 
             :
             <h2 className="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] text-fourth text-2xl bold">{item.receiverName[0]}</h2>
         }
            </div>
        </>
    );
}; 

export default ProfilePictureReceiver;