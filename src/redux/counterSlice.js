import { createSlice } from "@reduxjs/toolkit";

const counterSlice = createSlice({
    //Actions, reducer, state
    name: "counterSlice",
    initialState:{
        count:50,
        name:"Brandon",
        users: ["",0,false]
    },
    reducers:{
        increment: (state,action) => {
            state.count = state.count + action.payload
        }
    }
})

export const {increment, decrement} = counterSlice.actions

export default counterSlice.reducer