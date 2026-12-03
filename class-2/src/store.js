import { configureStore } from "@reduxjs/toolkit";
import counterSlice from "./slices/counterSlice";
import todoSlice from "./slices/todoSlice";
import paginationSlice from "./slices/paginationSlice";
import movieSlice from "./slices/moviSlice";
const store=configureStore({
    reducer:{
        counterState:counterSlice.reducer,
        todoState:todoSlice.reducer,
        paginationState:paginationSlice.reducer,
        movieState:movieSlice.reducer
    }
});
export default store;