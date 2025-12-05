import { useRef  } from "react";


function Todo({onaddclick}) {

  // let [todonam,settodonam]=useState("");
  // let [tododate,settododate]=useState("");

  let todonameelement=useRef();
  let tododateelement=useRef();
  let todotimeelement=useRef();

  // let handlenam=(event)=>{
  //   settodonam(event.target.value)
  // }
  // let handledate=(event)=>{
  //   settododate(event.target.value)
  // }

  let handleadd=(event)=>{
   event.preventDefault();
      let todonam=todonameelement.current.value;
       let tododate=tododateelement.current.value;
       let todotime=todotimeelement.current.value;
      todonameelement.current.value="";
      tododateelement.current.value="";
      todotimeelement.current.value="";
      onaddclick(todonam,tododate,todotime);
    //  settododate("");
    //  settodonam("");
  }
//  
    return <div className="container text-centre">
    <form className="row"style={{ margin: '20px',alignItems: 'center'}} onSubmit={handleadd}>
    <div className="col-2" >
      <input type="text"
      ref={todonameelement}
       placeholder="ENTER YOUR TO DO" 
      // value={todonam}
      // onChange={handlenam}
      />
    </div>
    <div className="col-2">
      <input type="date" ref={tododateelement}
      // value={tododate}
      //  onChange={handledate}
      />
    </div>
     <div className="col-1">
      <input type="time" ref={todotimeelement}
      // value={tododate}
      //  onChange={handledate}
      />
    </div>
    <div className="col-1">
      <button type="submit" className="btn btn-success "
      // onClick={handleadd}
      >
    ADD
      </button>
    </div>
  </form>
  </div>
 
}
export default Todo;