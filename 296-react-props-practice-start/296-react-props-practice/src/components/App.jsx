import React from "react";
import Avatar from "./Avatar";
import Deatils from "./Deatils";
import contacts from "../contacts"
import Card from "./Card";

function createCard(contact){
  return <Card 
  name={contact.name}/>
}

function App(props) {
  return (
      <>
      <div>
        <h1 className="heading">My Contacts</h1>
        {contacts.map(createCard)}
      </div>
    </>
  );
}

export default App;




/* <h1 className="heading">My Contacts</h1>
      <Avatar img="https://th.bing.com/th/id/OIP.9_0V54kmBlqqDQizscxzlQHaEK?w=319&h=180&c=7&r=0&o=5&dpr=1.3&pid=1.7"/>
      <div>
      <div className="card">
        <div className="top">
          <h2 className="name">{props.name}</h2>
          <Avatar img={props.imgURL}/>
        </div>
        <div className="bottom">
         <Deatils det={props.phone}/>
         <Deatils det={props.email}/>
        
        </div>
      </div>
    </div> */