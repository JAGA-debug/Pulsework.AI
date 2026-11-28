import Mobiles from "./components/Mobiles";
import Watches from "./components/Watches";
import Carousel from "./components/Carousel";
import IntrestingFinds from "./components/Intresting";
import Spotlights from "./components/Spotlights";
function App(){
  
//   let[student , setStudent] = useState("Madhan");
//   let [age , setAge] = useState("20");
//   let name = "joshua";
//   function Change(){
//     setStudent("jagadeep");
//     setAge("30");
//     name = "Manoj";
//     console.log(name);
//   }
  return(
    <>
    {/* <h1>{student}</h1>
    <h1>{name}</h1>
    <h1>{age}</h1>
    <button onClick={Change}>change Name</button> */}
    <h1 className="site-title">MYKART</h1>
    <Carousel></Carousel>
    <IntrestingFinds/>
    <Spotlights/>

    <Watches/>
    <Mobiles/>
    
    </>     
  )
}
export default App;