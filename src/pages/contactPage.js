import React from "react";
import MainLayoutPage from "../components/commonComponents/mainLayoutPage";
 import Contact from "../components/contactComponents/contact";
const ContactPage = () => {
  return (
    <MainLayoutPage title="Car broker">
      <div className="flex flex-col gap-12  ">
        <Contact />
      </div>
    </MainLayoutPage>
  );
};

export default ContactPage;
