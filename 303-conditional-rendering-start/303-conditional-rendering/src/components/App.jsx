import React from "react";
import Login from "./Login";
import Input from "./Input";


var isLoggedIn=false;

function renderConditinally(){
  if(isLoggedIn === true){
    return <h1>HELLO</h1>
  }
  else{
    return (

     <Login/>
    )
  }
}

function App() {
  return (
    <div className="container">
      {renderConditinally()}
    </div>
  );
}

export default App;
