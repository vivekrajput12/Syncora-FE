import { configureStore } from '@reduxjs/toolkit'
import authReducer from './slices/auth'
import chatReducer from './slices/chat'
const store = configureStore({
    reducer: {
        auth:authReducer,
        chatState:chatReducer
    }
})
export default store;