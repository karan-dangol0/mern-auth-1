import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { handleSuccess, handleError } from "../utils.jsx";
import { ToastContainer } from "react-toastify";

const Home = () => {
  const [loggedInUser, setLoggedInUser] = useState("");
  const [productsDetails, setProductsDetails] = useState([]);
  const navigate = useNavigate();


  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("loggedInUser");
    handleSuccess("Logged out", 1000);
    setTimeout(() => {
      navigate("/login");
    }, 1000);
  };

  useEffect(() => {
    setLoggedInUser(localStorage.getItem("loggedInUser"));
  }, []);

  const fetchProducts = async () => {
    try {
      // const url = "http://localhost:3000/products";
      const url = "https://mern-auth-1-weld.vercel.app/products";
      
        /*const headers = {
          headers: {
            "Authorization": localStorage.getItem("token")
          }
        }*/
      
      // const response = await fetch(url, headers);

      const response = await fetch(url, {
        headers: {
          // Authorization: localStorage.getItem("token"),
          Authorization: `${localStorage.getItem("token")}`
        },
      });
      {
        /* if (!response.ok) {
          handleError(error)
        }*/
      }
      const result = await response.json();
      console.log(result);
      
      setProductsDetails(result);
      {/*const { success, message, error } = result;
      if (!success) {
        handleError(message);
      */}}
      // console.log(result);
     catch (error) {
      handleError(error);
    }
  };
  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <>
      <div className="w-full h-screen flex flex-col justify-center items-center">
        <h1>Hello, {loggedInUser}</h1>
        <button onClick={handleLogout} className="bg-blue-300 px-5 py-3 rounded-lg ">
          Logout
        </button>
        {
          productsDetails && productsDetails?.map((product, index) => (
            <ul key={index}>
              <li key={index}>{product.name}: {product.price}</li>
            </ul>
          ))
        }
        <ToastContainer />
      </div>
    </>
  );
};

export default Home;
