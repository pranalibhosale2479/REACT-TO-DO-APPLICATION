function Todoitem({todonam,tododate,todotime,ondltclick}) {
  
    return <div className="container"> 
    <div className="row rowkg" style={{ margin: '20px'} }>
    <div className="col-2">{todonam}</div>
    <div className="col-2">{tododate}</div>
    <div className="col-1">{todotime}</div>
    <div className="col-1">
      <button type="button" className="btn btn-danger btnkg" 
      onClick={()=>ondltclick(todonam,tododate,todotime)}>
        Delete</button>
    </div>
  </div>
  </div>
}

export default Todoitem;