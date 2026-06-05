import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { loginUser } from '../slices/auth'
import { useNavigate } from 'react-router-dom'


const Login = (props) => {
    const [commonState, setCommonState] = useState({
        isLogin: true
    })
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const authResponse = useSelector((state) => state.auth?.authUser)
    useEffect(() => {
        console.log("authUser ",authResponse)
        if(authResponse?.status == 0){
            navigate('/dashboard')
        }
    },[authResponse])
    const SignInOption = [
        {
            img: '/images/google.svg',
            text: 'Google'
        },
        {
            img: '/images/facebook.png',
            text: 'Facebook'
        },
        {
            img: '/images/apple-logo.png',
            text: 'Apple'
        }
    ]
    const handleLoginOrSignUp = () => {
        setCommonState((prev) => ({
            ...prev,
            isLogin: !prev.isLogin
        }))
    }
    const handleChange = (feild , e)=>{
        setCommonState((prev)=>({
            ...prev,
            [feild]: e.target.value
        }))
    }
    const handleSubmit = () => {
        let param = {}
        param.email = commonState.email
        param.password = commonState.password
        dispatch(loginUser(param))
    }
    return (
        <>
            {/* <div className='h-screen flex justify-center items-center bg-gradient-to-br from-[#E0EAFC] to-[#CFDEF3]'> */}
            <div className='h-screen flex justify-center items-center bg-gray-100'>
                <div className='w-full sm:w-[420px] md:w-[530px] rounded-[25px] border border-solid border-gray-300 shadow-lg'>
                    <div className='m-auto bg-white p-[25px] rounded-tl-[25px] rounded-tr-[25px] rounded-bl-[10px] rounded-br-[10px] border-bottom-right-radius  border-b border-b-gray-300 text-[16px]'>
                        <div className='flex justify-center '>
                            <div className={`border border-solid border-gray-300 rounded-[6px] pl-[10px] pr-[10px] pt-[2px] pb-[4px] cursor-pointer ${commonState.isLogin ? "" : "bg-gray-100"}`}
                                onClick={() => handleLoginOrSignUp()}>
                                <img className="inline w-[18px]" src='/images/login.svg' />
                                <span className='align-middle pl-[5px]'>Login</span>
                            </div>
                            <div className={`border border-solid border-gray-300 rounded-[6px] pl-[10px] pr-[10px] pt-[2px] pb-[4px] ml-[2px] cursor-pointer ${commonState.isLogin ? "bg-gray-100" : ""}`}
                                onClick={() => handleLoginOrSignUp()}>
                                <img className="inline w-[18px]" src='/images/signUp.svg' />
                                <span className='align-middle pl-[5px]'>Sign Up</span>
                            </div>
                        </div>
                        <div>
                            <div>

                                <div className='mt-[20px]'>
                                    <div>Email</div>
                                    <input onChange={(e)=>handleChange('email' , e)} className="border border-solid border-gray-300 rounded-[6px] p-[6px] mt-[5px] w-full" type='text' placeholder='Enter your email address' />
                                </div>
                                <div className='mt-[20px]'>
                                    <div>Password{commonState.isLogin && <span className='float-right cursor-pointer'>Forgot Password ?</span>}</div>
                                    <input onChange={(e)=>handleChange('password' , e)} className="border border-solid border-gray-300 rounded-[6px] p-[6px] mt-[5px] w-full" type='password' placeholder='Enter your Password' />
                                </div>
                                <div className='mt-[20px]'>
                                    <button className='cursor-pointer bg-black w-full p-[8px] text-white font-semibold hover:bg-violet-600 border-none outline-none rounded-[6px]  transition duration-300 ease-in-out' onClick={()=>handleSubmit()}>{commonState.isLogin ? "Log In" : "Sign Up"}</button>
                                </div>
                            </div>
                            <div class="flex items-center mt-[20px]">
                                <div class="flex-1 border-t border-gray-300"></div>
                                <span class="px-3 text-gray-400 text-sm">OR</span>
                                <div class="flex-1 border-t border-gray-300"></div>
                            </div>
                            <div>
                                {SignInOption.map((option, index) => (
                                    <div className="mt-[10px]" key={index}>
                                        <button
                                            className="w-full cursor-pointer flex items-center justify-center gap-2 p-[8px] font-semibold hover:bg-violet-600 border border-solid border-gray-300 outline-none rounded-[6px] transition duration-300 ease-in-out"
                                        >
                                            <img
                                                className="w-[18px]"
                                                src={option.img}
                                                alt={option.text}
                                            />
                                            <span className="text-sm">Continue With {option.text}</span>
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                    <div className='w-[420px] sm:w-[320px] m-auto pt-[10px] pb-[10px] text-center bg-gray-100'>
                        <span>{`${commonState.isLogin ? "Don't have an account yet ?" : "Already have an account ?"}`}</span><span>{`${commonState.isLogin ? " Sign up" : " Login"}`}</span>
                    </div>
                </div>
            </div>
        </>
    )
}

// const mapStateToProps = (state) => ({})

// const mapDispatchToProps = {}
export default Login

// export default connect(mapStateToProps, mapDispatchToProps)(login)