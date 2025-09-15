/* eslint-disable no-unused-vars */
import { createSlice } from '@reduxjs/toolkit'

const initialState = { count: 0 }

const counterSlice = createSlice({
  name: 'counter',
  initialState,
  reducers: {
    setCountIncrement: (state) => {
        state.count += 1;
    },
    setCountDecrement: (state) => {
        state.count -= 1;
    },
    setCountIncrementBy5: (state, action) => {
        state.count = state.count + action.payload;
    }
  },
})

export default counterSlice.reducer

export const {setCountIncrement, setCountDecrement, setCountIncrementBy5} = counterSlice.actions