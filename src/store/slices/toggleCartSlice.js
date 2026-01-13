import { createSlice } from "@reduxjs/toolkit";

const initialState = ({show:true})

const toggleCartSlice = createSlice({
    name:'toggleCart',
    initialState,
    reducers:{
        handleShow(state){
            state.show = !state.show
        }
    }
})

export const toggleCartActions = toggleCartSlice.actions;
export default toggleCartSlice;