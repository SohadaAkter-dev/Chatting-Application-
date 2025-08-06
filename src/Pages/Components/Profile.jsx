import { useDispatch, useSelector } from "react-redux";
import FriendList from "../Item/FriendList";
import Grouplist from "../Item/Grouplist";
import SideMenu from "../SideMenu";
import { json, useNavigate } from "react-router-dom";
import { createRef, useEffect, useState } from "react";
import { FaCloudUploadAlt } from "react-icons/fa"; 
import "cropperjs/dist/cropper.css";
import { Cropper } from "react-cropper";
import { getDownloadURL, getStorage, ref, uploadString } from "firebase/storage";
import { getAuth, updateProfile } from "firebase/auth";
import { userLoginInfo } from "../../Slice/userSlice";
// import Cropper, { ReactCropperElement } from "react-cropper";
const Profile = () => {
  const storage = getStorage();
  const auth = getAuth();
  const dispatch = useDispatch()
    //   upload profile
    const [image, setImage] = useState();
    const [cropData, setCropData] = useState("#");
    const cropperRef = createRef('');
    const handleProfileUpload = (e) => {
        e.preventDefault();
        let files;
        if (e.dataTransfer) {
          files = e.dataTransfer.files;
        } else if (e.target) {
          files = e.target.files;
        }
        const reader = new FileReader();
        reader.onload = () => {
          setImage(reader.result);
        };
        reader.readAsDataURL(files[0]);
      };

      const getCropData = () => {
        if (typeof cropperRef.current?.cropper !== "undefined") {
          setCropData(cropperRef.current?.cropper.getCroppedCanvas().toDataURL());
          const storageRef = ref(storage,auth.currentUser.uid);
          const message4 = cropperRef.current?.cropper.getCroppedCanvas().toDataURL();
          uploadString(storageRef, message4, 'data_url').then((snapshot) => {
            getDownloadURL(storageRef).then((downloadURL) => {
              console.log('File available at', downloadURL);
              updateProfile(auth.currentUser,{
                photoURL: downloadURL
              })
              dispatch(userLoginInfo({
                ...data,
                photoURL : downloadURL
              }));
              localStorage.setItem("user",JSON.stringify(auth.currentUser))
              setModal(false);
            });
});
        }
      };
    //   upload profile

    const[modal,setModal]=useState(false); 

    const navigate = useNavigate()
    const data = useSelector((state)=> (state.userLoginInfo.userInfo)); 
    console.log(data.displayName)
    console.log(data)
    useEffect(()=>{
        if(!data){
            navigate('/')
        }
    },[])
    return ( 
        <div className=" profile">
            <div className="menu">
            <SideMenu></SideMenu> 
            </div>
            <div className="profile-details">
            <div className="profile-text">
            <div className="logo flex gap-3  justify-center items-center">
            <h2>Welcome to your TextTwist Profile</h2>
            <img src="/images/TextTwist.png" alt="" />
            </div>
            <div className="profile-img">
            <img className="" src= {data?.photoURL} alt="" />
            <div className="profile-icon" onClick={() => setModal(!modal)}><FaCloudUploadAlt /></div>
            </div>
            <h1 className="text-center">{data?.displayName}</h1>
            </div>
            <div className="profile-item">
                <div className="listItem">
                    <FriendList></FriendList>
                </div>
                <div className="listItem"><Grouplist></Grouplist></div>
            </div>
            </div> 
            {
                modal&&
                 <div className="profileUpModal ">
                     <div className="proback">
                    <p>Upload profile picture</p> 
                    
       
                    <div className="flex justify-evenly"> 
                   {
                    image?
                      <div>
                   <div className="box" style={{ width: "100",  }}>
                    <h1  >Preview</h1>
                    <div  className="img-preview"/>
                  </div>
                   </div>
                   :
                   <div className="profileimg">
                   <img src={data.photoURL} alt="" />
                 </div> 
                   }
                     {
                      image&&
                      <div className="box" style={{ width: 100}}>
                      <h1>
                      <button onClick={getCropData}>Crop Image</button>
                      </h1>
                      <img className="cropimg" src={cropData} alt="cropped"/>
                    </div>
                     }
                    </div>
                    <div className="upload mt-[20px]">
                        <input onChange={handleProfileUpload} type="file" />
                        {
                    image&&
                    <Cropper
                    ref={cropperRef}
                    style={{ height: 200, width: 400,textAlign:"center" }}
                    zoomTo={0}
                    initialAspectRatio={1}
                    preview=".img-preview"
                    src={image}
                    viewMode={1}
                    minCropBoxHeight={10}
                    minCropBoxWidth={10}
                    background={false}
                    responsive={true}
                    autoCropArea={1}
                    checkOrientation={false} // https://github.com/fengyuanchen/cropperjs/issues/671
                    guides={true}
                />
                  } 
                         </div>
                     <div className="flex">
                      {
                        image&&
                     <button onClick={getCropData}  className="button3 mr-2 mt-5">Upload</button>
                      }
                     <button className="button2" onClick={() => {setModal(!modal),setCropData(''),setImage('')}}>Cancel</button> 
                     </div>
                </div>
               </div>
            }
            </div> 
    );
};

export default Profile;