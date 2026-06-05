
import { createSlice } from "@reduxjs/toolkit";
import ChatList from "../pages/chat/chatList";
const chatSlice = createSlice({
    name: 'chat',
    initialState: {
        chatList: [],
        selectedConversation: null,      // Active chat room / user
        messages: [],            // Messages of currently selected chat
        unreadCount: {},         // {chatId: number} map for notif badge
        typingUsers: {},         // {chatId: [usernames]}
        isLoading: false,
    },
    reducers:{
        setChatList: (state, action) => {
        state.chatList = action.payload;
        },

        selectConversation: (state, action) => {
        state.selectedConversation = action.payload;
        state.messages = []; // clear old chat messages when switching
        },

        setMessages: (state, action) => {
        state.messages = action.payload;
        },

        addMessage: (state, action) => {
        state.messages.push(action.payload);
        },

        addUnread: (state, action) => {
        const chatId = action.payload;
        state.unreadCount[chatId] = (state.unreadCount[chatId] || 0) + 1;
        },

        clearUnread: (state, action) => {
        const chatId = action.payload;
        state.unreadCount[chatId] = 0;
        },

        setTypingUsers: (state, action) => {
        state.typingUsers = action.payload;
        }
    }
})
export const {
  setChatList,
  selectConversation,
  setMessages,
  addMessage,
  addUnread,
  clearUnread,
  setTypingUsers,
} = chatSlice.actions;
export default chatSlice.reducer;