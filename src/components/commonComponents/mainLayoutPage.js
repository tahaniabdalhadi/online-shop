import React from "react";
import Topbar from "../homeComponents/topBar";
import Navbar from "../homeComponents/navbar";
import Footer from "./footer";
   
const MainLayoutPage = ({ title, children }) => {
  return (
    <>
      
      <div className="text-body font-body">
        <main className="main flex flex-col">
           <Topbar />
        <Navbar />{children}
        <Footer/>
         </main>
      </div>
    </>
  );
};

export default MainLayoutPage;
