import { configureStore } from "@reduxjs/toolkit";
import toggleCartSlice from "./slices/toggleCartSlice";
import cartSlice from "./slices/cartSlice";


const store = configureStore({
    reducer:{
        cart:cartSlice.reducer,
        toggleCart:toggleCartSlice.reducer,
    }
})

export default store;