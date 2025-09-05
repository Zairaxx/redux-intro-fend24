import { configureStore } from "@reduxjs/toolkit";
import CounterSlice from './counterSlice'
import UserSlice from './userSlice'
const store = configureStore({
    reducer:{
        counter:CounterSlice,
        users:UserSlice
    }
})

export default store