import { createSlice } from "@reduxjs/toolkit";

const messageSlice = createSlice({
    name: "message",
    initialState: {
        messages: [],

    },
    reducers: {
        setMessage: (state, action) => {
            state.messages = action.payload;
        },
        addMessage: (state, action) => {
            state.messages.push(action.payload); // ✅ Append single new message (for real-time)
        }

    }
});


export const { setMessage, addMessage } = messageSlice.actions;
export default messageSlice.reducer;