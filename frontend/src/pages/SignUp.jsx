import axios from 'axios';
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';
import shopping from '/public/shoppingcart.jpg';
import user from '/user.png'
export default function SignUp() {
    const [username, Setname] = useState();
    const [email, Setemail] = useState();
    const [password, Setpassword] = useState();
    const navigate = useNavigate();
    const submitHandeler = (e) => {
        e.preventDefault();
        axios.post('http://localhost:4000/signup', { username, email, password }).then(res => {
            const userId = res.data.userId;
            console.log(userId);
            navigate('/login');
        }).catch(err => {
            console.log(err);
        })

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
                <div className="w-full md:w-2/5 bg-[#0c831f]  shadow-lg p-8">
                    <div className="relative  flex justify-center items-center mb-8">

                        <div className=" bg-white border-2 border-[#0c831f] rounded-full w-24 h-24 absolute flex justify-center mb-16 items-center">
                            <img src={user} alt="" className='h-[70%]' />
                        </div>

                    </div>
                    <div className=''>
                        <div className='text-center font-medium mt-5 mb-5 text-3xl'>
                            Sign-Up
                        </div>
                    </div>
                    <form action="" onSubmit={submitHandeler}>
                        <div className="flex flex-col space-y-4 ">
                            <input
                                type="text"
                                placeholder="Username"
                                onChange={(e) => {
                                    Setname(e.target.value)
                                }}
                                className="border border-gray-300 outline-none rounded-lg px-4 py-3"


                            />
                            <input
                                type="email"
                                placeholder="Email"
                                onChange={(e) => {
                                    Setemail(e.target.value)
                                }}
                                className="border border-gray-300 outline-none rounded-lg px-4 py-3"
                            />
                            <input
                                type="password"
                                placeholder="Password"
                                onChange={(e) => {
                                    Setpassword(e.target.value)
                                }}
                                className="border border-gray-300 outline-none rounded-lg px-4 py-3"
                            />
                            <button className="bg-gray-700 text-white font-medium rounded-lg px-5 py-2 hover:bg-gray-600">
                                Sign-Up
                            </button>

                            <p className="text-white text-center">
                                Already have an account?
                                <Link to={"/login"}>
                                    <span className='text-white ml-1 font-medium'>
                                        Login
                                    </span>
                                </Link>
                            </p>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );

}