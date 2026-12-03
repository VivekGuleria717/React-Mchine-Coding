import {createSlice} from "@reduxjs/toolkit";

const counterSlice=createSlice({
    name:"counterSlice",
    initialState:{
        count:0
    },
    reducers:{
       increment: (state) => { 
        state.count=state.count+1;
       },
       decrement: (state) => { 
        state.count=state.count-1;
       } ,
       reset: (state) => {
        state.count=0;
       }
    }
});
export const {increment,decrement,reset}=counterSlice.actions;
export default counterSlice;