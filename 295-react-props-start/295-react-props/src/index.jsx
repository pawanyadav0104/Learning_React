import React from "react";
import ReactDOM from "react-dom";
import Cards from "./Cards";

ReactDOM.render(
  <div>
    <h1>My Contacts</h1>
    <Cards
     name="BEYONCE" 
     img="https://blackhistorywall.files.wordpress.com/2010/02/picture-device-independent-bitmap-119.jpg"
     tel="56522100"
     email="jhdbj@gmail.com"
     />
   <Cards/>
   <Cards
     name="tom Cruise" 
     img="https://th.bing.com/th/id/OIP.ho6MqPT4WBIoF3PB38_NjgHaLG?w=204&h=306&c=7&r=0&o=5&dpr=1.3&pid=1.7"
     tel="11322100"
     email="tom7874@gmail.com"
     />
   <Cards/>


  </div>,
  document.getElementById("root")
);

// If you're running this locally in VS Code use the commands:
// npm install
// to install the node modules and
// npm run dev
// to launch your react project in your browser
