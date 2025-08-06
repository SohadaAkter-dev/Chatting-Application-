import Lottie from "lottie-react"; 
import regAni from "../../public/animation/Animation - 1701835958457.json" 
import { Link } from "react-router-dom";
const Error = () => {
    return (
        <>
             <Link className="flex justify-center mt-5 " to='/profile'><div className="error bg-primary text-white rounded-lg px-5 py-2">Go to profile</div></Link>
        <div className="flex justify-center items-center h-screen w-full">
            <Lottie className="lottie" animationData={regAni}></Lottie> 
        </div>
        </>
    );
};

export default Error;