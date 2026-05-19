import { createSlice } from "@reduxjs/toolkit";


const initialState={
    value:0
}

const counterSlice= createSlice({
    name:"counterSlice",
    initialState,
    reducers:{
        increment:(state)=>{
            state.value+=1
        },
        decrement:(state)=>{
            state.value-=1
        },
        incrementByFive:(state,action)=>{
            state.value= state.value+action.payload
        }
    }

})

export const {increment,decrement,incrementByFive} = counterSlice.actions
export default counterSlice.reducer