import { createSlice } from "@reduxjs/toolkit";

const UserSlice = createSlice({
    name:"UserSlice",
    initialState:{
        users:["Kalle Anka","Musse Pigg"]
    },
    reducers: {
            removeUser: (state,action) => {state.users.pop()},
        }
    })

export const {removeUser} = UserSlice.actions;
export default UserSlice.reducer
