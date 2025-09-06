import React, {useState} from "react";
import { useNavigate } from "react-router-dom";
import SignupSvg from "../assets/signup.svg";
import { Link } from "react-router-dom";
import Login from "./login";
import { ToastContainer } from "react-toastify";
import { handleError, handleSuccess } from "../utils.jsx";
const SignUp = () => {

    
    const [signupInfo, setSignupInfo] = useState({
        name: "",
        email: "",
        password: "",
    });

    const navigate = useNavigate();

    const handleChange = (e) => {
        // setFormData(...formData, e.target.[name]: e.target.value);
        // 
        setSignupInfo(prevState => ({
            ...prevState,
            [e.target.name]: e.target.value
        }))
    };

    const handleSubmit = async(e)=> {
        e.preventDefault();
        
        const { name, email, password } = signupInfo;

        if (!name || !email || !password) {
            return handleError("All fields are required");
        }
        try {
            // const url = "http://localhost:3000/api/auth/register";
          const url = "https://mern-auth-1-weld.vercel.app/api/auth/register";
            const response = await fetch(url, {
                method: "POST", 
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(signupInfo)
                
            });
            
            const result = await response.json();
            const { success, message, error } = result;
            if (success) {
                handleSuccess(message);
                
                setTimeout(() => {
                    navigate("/login");
                }, 1500);
            } else if (error) {
                const details = error?.details[0].message;
                handleError(details);
            } else if (!success) {
                handleError(message);
            }
            console.log(result);
            
            
            
        } catch (error) {
            handleError(error);
            
        }



    }
    return (
    <>
      <div className="min-w-screen min-h-screen bg-gray-900 flex items-center justify-center px-5 py-5">
        <div
          className="bg-gray-100 text-gray-500 rounded-3xl shadow-xl w-full overflow-hidden"
          style={{ maxWidth: "1000px" }}
        >
          <div className="md:flex w-full">
            {/* Left Side Illustration */}
            <div className="hidden md:block w-1/2 bg-indigo-500 py-10 px-10">
              {/* ✅ You can keep your SVG here */}
             {/* <img
                src="https://via.placeholder.com/400x400"
                alt="illustration"
                className="w-full h-auto"
              />*/}
                            <img src={SignupSvg} />
            </div>

            {/* Right Side Form */}
            <div className="w-full md:w-1/2 py-10 px-5 md:px-10">
              <div className="text-center mb-10">
                <h1 className="font-bold text-3xl text-gray-900">REGISTER</h1>
                <p>Enter your information to register</p>
              </div>

              <form onSubmit={handleSubmit}>
                <div className="flex -mx-3">
                  <div className="w-full px-3 mb-5">
                    <label className="text-xs font-semibold px-1">Name</label>
                    <div className="flex">
                      <input
                        type="text"
                        name="name"
                        value={signupInfo.name}
                        onChange={handleChange}
                        className="w-full pl-3 pr-3 py-2 rounded-lg border-2 border-gray-200 outline-none focus:border-indigo-500"
                        placeholder="John"
                      />
                    </div>
                  </div>
                
                </div>

                <div className="flex -mx-3">
                  <div className="w-full px-3 mb-5">
                    <label className="text-xs font-semibold px-1">Email</label>
                    <div className="flex">
                      <input
                        type="email"
                        name="email"
                        value={signupInfo.email}
                        onChange={handleChange}
                        className="w-full pl-3 pr-3 py-2 rounded-lg border-2 border-gray-200 outline-none focus:border-indigo-500"
                        placeholder="johnsmith@example.com"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex -mx-3">
                  <div className="w-full px-3 mb-12">
                    <label className="text-xs font-semibold px-1">Password</label>
                    <div className="flex">
                      <input
                        type="password"
                        name="password"
                        value={signupInfo.password}
                        onChange={handleChange}
                        className="w-full pl-3 pr-3 py-2 rounded-lg border-2 border-gray-200 outline-none focus:border-indigo-500"
                        placeholder="************"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex -mx-3">
                  <div className="w-full px-3 mb-5">
                    <button
                      type="submit"
                      className="block w-full max-w-xs mx-auto bg-indigo-500 hover:bg-indigo-700 text-white rounded-lg px-3 py-3 font-semibold"
                    >
                      REGISTER NOW
                    </button>
                  </div>
                                </div>
                                
                
                <div className="text-center ">
                                    <div className="">Already have an account?
                                        <Link to="/login" className="text-blue-500 p-2">Login</Link>
                    </div>
                                </div>
                                
                                <ToastContainer />
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default SignUp;
