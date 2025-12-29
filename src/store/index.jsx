import { configureStore } from '@reduxjs/toolkit'
import bookslidereduxer from "./bookslice"
const store=configureStore({
    reducer:{
        book:bookslidereduxer
    }  
})
export default store
