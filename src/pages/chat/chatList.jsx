import React from "react";
import ChatListItem from "./chatListItem";
import { useSelector } from "react-redux";

const ChatList = (props) => {
  const chatList = useSelector(state => state.chatState?.chatList) || [
    
  ];
  return (
    <div className="h-full flex flex-col">
      
      <div className="p-5 text-xl font-semibold">Home</div>

      <div className="flex-1 overflow-y-auto">
        {chatList?.map((item, i) => (
          <ChatListItem key={i} item={item} selectChat = {props.selectChat}/>
        ))}
      </div>
    </div>
  );
};

export default ChatList;
