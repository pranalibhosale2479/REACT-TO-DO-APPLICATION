import Todoitem from "./Todoitem";

function Todoitem1({todoItems,ondltclick}){
   
   return <div
    className="items-container">
   {todoItems.map((item)=>(
    <Todoitem 
    key={item.name}
    tododate={item.date} 
    todonam={item.name}
    todotime={item.time}
     ondltclick={ondltclick}
>
    </Todoitem>
   ))}
   </div>
}
export default Todoitem1;