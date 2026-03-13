import { createSlice } from "@reduxjs/toolkit";


const userSlice = createSlice({
    name : "user",
    initialState : {
        userData : null
    },
    reducers : {
        setUserData: (state, acion)=>{
            state.userData = acion.payload
        },
        updateCredits : (state, action)=>{
            if(state.userData){
                state.userData.credits = action.payload
            }
        }
    }
})

export const { setUserData,updateCredits } = userSlice.actions

export default userSlice.reducer