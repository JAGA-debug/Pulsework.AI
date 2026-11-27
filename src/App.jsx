import Mobiles from "./components/Mobiles";
import Watches from "./components/Watches";
//import Card from "./components/Card";
import { useState } from "react";

function App(){
      let[student,setStudent]=useState("jagadeep");
      let[age,setAge]=useState("19")


  let name="jaga"
  function change(){
    setStudent("jagadeep m");
    setAge("18")

    name="MSD";
    console.log(name);
    console.log(age);
    
    
  }
  return(
    <>
         <h1>{student}</h1>
        <h1>{name}</h1>
        <h1>{age}</h1>
        <button onClick={change}>change name</button>
        <button onClick={change}>change age</button>
    </>
  )
}
export default App;