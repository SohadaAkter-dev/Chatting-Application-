import { getDownloadURL, getStorage, ref, uploadString } from "firebase/storage";
import { useEffect, useState } from "react";
const ProfilePicture = ({item}) => {
    const storage = getStorage();
    const[image,setImage] = useState('');
    const profilePictureRef = ref(storage,item.id);

    useEffect(()=>{
     getDownloadURL(profilePictureRef)
     .then((url) =>{
        setImage(url);
     })
        .catch((error) =>{
            console.log(error);
        }) 
    },[]); 
    return (
        <>
         <div className="img relative"> 
         {
             image?
             <img src={image} alt="" /> 
             :
             <h2 className="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] text-fourth text-2xl bold">{item.username[0]}</h2>
         }
            </div>
        </>
    );
};

export default ProfilePicture;