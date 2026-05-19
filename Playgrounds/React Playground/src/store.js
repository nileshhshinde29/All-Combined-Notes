import { configureStore } from "@reduxjs/toolkit";
import counterSlice from "./ReduxToolkit/counter/CounterSlice"

const store = configureStore({
    reducer: {
        counter: counterSlice
    }
})

export default store