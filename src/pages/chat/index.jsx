import React, { useEffect, useState } from "react";
import ChatList from "./chatList";
import MessageArea from "./messageArea";
import { Group } from "lucide-react";
import { useSelector } from "react-redux";

const ChatArea = () => {
  const [commonState , setCommonState] = useState({})
  const loggedInUser = useSelector(state=>state.auth?.loggedInUser?.data)
  console.log("loggedInUser ",loggedInUser)
  const [chatList , setChatList] = useState([
  {
    name: "Invest online Dev",
    message: "You: 2 baje tak system down hi rahange?",
    time: "22:14",
    icon: "I",
  },
  {
    name: "Rahul",
    message: "Hello",
    time: "17:55",
    icon: "🔥",
  },
])
  const selectedConversation = useSelector(state=>state.chatState?.selectConversation)
  // const [selectedConversation , selectConversation] = useState({})
  const [selectedChatMessages , setChatMessages] = useState([
    {
      uid:'vivek123',
      name:'vivek',
      createdAt:"22 nov",
      message:"Hey",
      groupid:null,
      messageid:1
    },
    {
      uid:'rahul123',
      name:'rahul',
      createdAt:"22 nov",
      message:"Hey bro",
      groupid:null,
      messageid:2
    },
    {
      uid:'vivek123',
      name:'vivek',
      createdAt:"22 nov",
      message:"nice",
      groupid:null,
      messageid:3
    }
  ])

  useEffect(()=>{
    // getChatList
    // setChatMessages()
  },[])

  useEffect(()=>{
    // getChatMsg
  },[selectedConversation])

  // getChatMsg on change of state of selected chat
  // const selectChat = (obj = {})=> {
  //   selectConversation(obj)
  // }

  return (
    <div className="flex bg-[#F5F7FB] h-full">
      {/* LEFT SIDE → Chat List */}
      <div className="w-[35%] border-r bg-white">
        <ChatList/>
      </div>

      {/* RIGHT SIDE → Conversation Panel */}
      <div className="flex-1">
        <MessageArea
          selectedChatMessages = {selectedChatMessages}
        />
      </div>
    </div>
  );
};

export default ChatArea;
