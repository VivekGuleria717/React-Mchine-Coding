import { createSlice } from "@reduxjs/toolkit";
const todoSlice=createSlice({
    name:"todoSlice",
    initialState:{
        value:"",
        todoList:["Task 1","Task 2"]
    },
    reducers:{
        setValue: (state,descObj) => { 
         state.value=descObj.payload
        },
        addTask: (state)=> { 
            let newTaskarr=[...state.todoList,state.value];
            state.todoList=newTaskarr;
            state.value="";
        }
    }
});

export const {setValue,addTask}=todoSlice.actions;
export default todoSlice;