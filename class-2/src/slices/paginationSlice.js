import {createSlice} from "@reduxjs/toolkit";

const paginationSlice=createSlice({
    name:'paginationSlice',
    initialState:{
        pageNo:1
    },
    reducers:{
     actionhandleNext:(state)=>{
        state.pageNo=state.pageNo+1;
    },
    actionhandleprev:(state)=>{
        state.pageNo=state.pageNo>1?state.pageNo-1:state.pageNo;
    }
}
})
export const {actionhandleNext,actionhandleprev}=paginationSlice.actions;
export default paginationSlice;