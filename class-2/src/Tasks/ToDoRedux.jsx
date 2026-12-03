
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setValue,addTask } from "../slices/todoSlice";
const ToDoRedux = () => {
    const {value,todoList}=useSelector((store)=>{
        return store.todoState;
    });
    const dispatch=useDispatch();

    const handleChange=(e)=>{
        const updatedValue=e.target.value;
        dispatch(setValue(updatedValue));
    }
    const handleaddTask=()=>{
        if(value=="") return;
        dispatch(addTask())
    }
 

  return (
    <div style={{ maxWidth: "400px", margin: "auto", textAlign: "center" }}>
      <h2>To-Do List</h2>
      <div>
        <input className="border mr-1 p-1" value={value} type="text"
        onChange={(e)=>handleChange(e)}/> 
        <span className="border p-1 cursor-pointer"
         onClick={handleaddTask}>➕</span>
      </div>
      <ul>
        {todoList.map((task, index) => (
          <li key={index} style={{ margin: "10px 0" }}>
            {task}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ToDoRedux;
