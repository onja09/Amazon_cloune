import { createSlice } from "@reduxjs/toolkit"

const initialState = {
    products: [],
    userInfo: []
};

export const AmazonSlice = createSlice({
    name: "amazon",
    initialState,
    reducers: {
        addToCart: (state, action) => {
            const item = state.products.find((item) => item.id === action.payload.id)
            if (item) {
                item.quantity += action.payload.quantity
            } else {
                state.products.push(action.payload)
            }
        },
        deleteItem: (state, action) => {
            state.products = state.products.filter((item) => item.id !== action.payload)
        },
        resetCart: (state) => {
            state.products = []
        },
        increQuantity: (state, action) => {
            const item = state.products.find((item) => item.id === action.payload.id);
            if (item) {
                item.quantity += 1;
            }
        },
        decreQuantity: (state, action) => {
            const item = state.products.find((item) => item.id === action.payload.id);
            if (item && item.quantity > 1) {
                item.quantity -= 1;
            }else {
                item.quantity = 1
            }
        }
    }
});

export const { addToCart, deleteItem, resetCart, increQuantity, decreQuantity } = AmazonSlice.actions;
export default AmazonSlice.reducer;