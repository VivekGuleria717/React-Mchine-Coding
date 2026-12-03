import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { increment,decrement,reset } from "../slices/counterSlice";
const Counter=()=>{  
    const countfromslice=useSelector((store)=>store.counterState.count);
    const dispatch=useDispatch();
    // let [count, setCount]=useState(countfromslice);
    function handleincrement(){
        // count=count+1;
        // setCount(count+1);
        dispatch(increment());
    }

    function handledecrement(){
        // count=count-1;
        // setCount(count-1);
        dispatch(decrement());
    }
    function handlereset(){
        // count=0;
        // setCount(count);
        dispatch(reset())
    }
    
    return (
        <div className="flex justify-center gap-4 my-3">
            <button className="border  cursor-pointer" onClick={handleincrement}>➕</button>
            <h2>{countfromslice}</h2>
            <button className="border cursor-pointer" onClick={handledecrement}>➖</button>
            <button className="border cursor-pointer p-1" onClick={handlereset}>Reset</button>
        </div>
    );
};
export default Counter;