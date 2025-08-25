import axios from 'axios';
import { useState } from 'react'
import { Link,useNavigate } from 'react-router-dom';
import shopping from '/public/shoppingcart.jpg';
import user from '/user.png'
export default  function Login() {
    const [username,setusername]=useState();
    const [password,Setpassword]=useState();
    const navigate=useNavigate();
    const submitHandeler=async (e)=>{
        e.preventDefault();
        const result=await axios.post('http://localhost:4000/login',{username,password})
          if(result){
            localStorage.setItem('login',result.data);
              navigate('/');
         }
         else{
          console.log(result.data);
         }
    }
  return (
        
    <div className="flex justify-center items-center h-screen bg-gray-100 ">
    <div className="w-full h-[60%] max-w-screen-lg flex items-center  shadow-gray-300  shadow-xl  ">
                <div className="hidden bg-white h-[100%]   md:block w-3/5">
                    <img
                        src={shopping}
                        alt="Image"
                        className="w-[80%] h-[80%] ml-[10%] mt-[5%] rounded-xl object-cover "
                    />
                </div>
      <div className="w-full md:w-2/5 bg-[#0c831f] shadow-lg p-8">
        <div className="relative  flex justify-center items-center mb-8">
        
          <div className="border-2 border-[#0c831f] bg-white rounded-full w-24 h-24 absolute flex justify-center mb-16 items-center">
            <img src={user} alt=""  className='h-[70%]'/>
          </div>
      
        </div>
        <div className=''>
        <div className='text-center font-medium mt-5 mb-5 text-3xl'>
            Login
          </div>
        </div>
       <form action="" onSubmit={submitHandeler}>
       <div className="flex flex-col space-y-4 ">
          <input
            type="text"
            placeholder="Username"
            onChange={(e)=>{
              setusername(e.target.value)
             }}
            className="border border-gray-300 outline-none rounded-lg px-4 py-3"
          />
          <input
            type="password"
            placeholder="Password"
            onChange={(e)=>{
              Setpassword(e.target.value)
             }}
            
            className="border border-gray-300 outline-none rounded-lg px-4 py-3"
          />
        <div className='flex justify-end text-white'>
        <Link to={"/forgot"}>Forgot Password</Link>
        </div>
          <button  className="bg-gray-700 text-white font-medium rounded-lg px-5 py-2 hover:bg-gray-600">
            Login
          </button>
          <p className="text-white text-center">
            Don`t have an account?
            <Link to={"/signUp"} className='text-white ml-1 font-medium'>Sign Up</Link>
          </p>
        </div>
       </form>
      </div>
    </div>
  </div>
      );
  
}