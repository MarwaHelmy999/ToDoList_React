// import {React, useState , useEffect, createContext} from "react";
import { useRef, useState } from "react";
import "./App.css"

function App(){
  const [x , setx] = useState([])
  const inputRef = useRef()
  const Add = ()=> {
    const value = inputRef.current.value
    if (value === "" || value === " ") {
      alert("Enter task to be added");
      return; 
    }
    const newData = {complete: false , value}
    setx([...x , newData])
    inputRef.current.value =""
  }
  const itemDone = (index)=>{
    const newx = [...x]
    newx[index].complete = !newx[index].complete
    setx(newx)
  }
  const DeleteTask = (index)=>{
    const newx = [...x]
    newx.splice(index , 1)
    setx(newx)
  }
  console.log(x)
  return(
    <div className="App container-fluid " >
      <h2 className="text-center mb-4 fs-2 fs-md-1">To do list</h2>
      <ul>
        {
          x.map((item , index)=>{
            return <div>
              <div className="liContainer ">
                <li className={item.complete ? "DoneStyle" : ""} onClick={()=>itemDone(index)}>{item.value}</li>
                <i className="fa-solid fa-xmark close" style={{color: "#ededed;"}} onClick={()=>DeleteTask(index)}></i>
              </div>
              
            </div> 
          })
        }
      </ul>
      <input className="form-control w-50 mx-auto" ref={inputRef} placeholder="Enter new task..."/> 
      <button onClick={Add}>Add</button>
    </div>
  )
}  
export default App;