import React, { useEffect } from 'react';
 import './App.css';
import Aos from 'aos';
 import { BrowserRouter as Router } from "react-router-dom";
import RoutesComponent from './components/routesComponents/routesComponent';

const App = () => {
  
  useEffect(() => {
    Aos.init();
    const script = document.createElement("script");
    script.src = "assets/js/main.js";
    script.async = true;
    script.defer = true;
    document.body.append(script);
   
     }, []);

 
   
    
 return (
    <>
      <div
        className={`body1 bg-white text-body font-body  ar`}
        style={{ backgroundColor: "#F8F9FD" }}
      >
        <div
          className="main flex flex-col"
          style={{ backgroundColor: "#F8F9FD" }}
        >
          <Router>
  <RoutesComponent/>          </Router>
        </div>
      </div>
    </>
  );
  
   
};

export default App;