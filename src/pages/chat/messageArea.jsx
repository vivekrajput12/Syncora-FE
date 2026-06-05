import React, { useEffect, useState } from "react";

import MessageBubble from "./messageBubble";
import MessageInput from "./messageInput";
import ChatHeader from "./chatHeader";
import { useSelector } from "react-redux";
import { connectSocket, sendPrivateMsg } from "../../socket/socketListiners";

const MessageArea = (props) => {
  const [message, setMessage] = useState("");

  const selectedChatMessages = useSelector(state => state.chatState?.selectedChatMessages)
  const selectedConversation = useSelector(state => state.chatState?.selectedConversation)
  const loggedInUser = useSelector(state => state.auth?.loggedInUser)
useEffect(() => {
  if (!loggedInUser?.data?.uid) return;

  if (!window.isSocketConnected) {  
    window.isSocketConnected = true;
    connectSocket(loggedInUser.data.uid, (msg) => {
      console.log("📩 Received on FE:", msg);
    });
  }
}, [loggedInUser?.data?.uid]);



  const sendMsg = () => {
    const msgObj = {
    content: message,
    type: "TEXT"
  }
    const recId = selectedConversation?.uid;
    sendPrivateMsg("ccd80762-ffb1-4964-86e0-d4cc2998da16", msgObj);
    console.log("message input ", message)
  }


  return (
    <div className="flex flex-col h-full">

      <ChatHeader />

      {/* MESSAGES */}
      {selectedChatMessages?.map((item, index) => {
        return (
          <div className="flex-1 overflow-y-auto px-6 py-4 space-y-3 bg-[#F7F9FC]" key={index}>
            <MessageBubble sender={item.name} message={item.message} time={item.createdAt} isOwn={item.uid == loggedInUser?.uid} />
          </div>
        )
      })}
      {/* INPUT */}
      <MessageInput message = {message} setMessage={(msg)=>{setMessage(msg)}} sendMsg = {()=>sendMsg()}/>
    </div>
  );
};

export default MessageArea;
