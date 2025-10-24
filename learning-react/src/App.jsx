import "./App.css";
import Header from "./Header";
import Lists from "./Lists";
import Message from "./Message";
import {add,subtract,multiply,divide} from "./Calculator"

function App() {
  const time = new Date().getHours();

  return (
    <>
      <Header />
      <h1 className="heading">
        welcome to the world of React lets start learing
      </h1>

      <h3>time is {time}</h3>
      <Message/>
      <Lists />

      <h6>performing some of the calculations</h6>
      {add(3,5)};
      {subtract(8,4)};
      {multiply(6,3)};
      {divide(24,6)};

    </>
  );
}

export default App;
