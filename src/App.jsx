import Todoname from "./Components/Todoname";
import Todo from "./Components/Todo";
import "./App.css";
import Todoitem from "./Components/Todoitem";
import Todoitem1 from "./Components/Todoitem1";
// import Welcome from "./Components/Welcome";
import { useState } from "react";
function App() {
  
  const[todoItems,settodoItems]=useState([])
  const addnewitem=(itemname, itemdate,itemtime)=>{
      // console.log(`new item added: ${itemname} date:${itemdate}`)
      let newtodoitems=[...todoItems,
         {name:itemname,date:itemdate,time:itemtime},]
        settodoItems(newtodoitems)
  }

  const handledlt=(todoitemname)=>{
    let newtododltitems=todoItems.filter(item=> item.name!==todoitemname)
    settodoItems(newtododltitems)
    // console.log(`item deleted: ${todoitemname}`)
  }
   return  <center className="todocontainer"  > 
   <img className="imageimage" src="https://cdn.pixabay.com/photo/2020/08/16/03/30/remote-5491798_640.png" alt="" />
    <Todoname></Todoname>
    <Todo onaddclick={addnewitem}></Todo>
    {/* <Welcome></Welcome> */}
    <Todoitem1 
     todoItems={todoItems}
     ondltclick={handledlt} 
   ></Todoitem1>   
   <p>Transform Your To-Do List into Done!.</p> 
  </center>
 
  
}

export default App;