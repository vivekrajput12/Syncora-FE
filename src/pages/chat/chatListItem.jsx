import React from "react";
import { selectConversation } from "../../slices/chat";

const ChatListItem = ({ item }) => {
  return (
    <div className="flex items-start gap-4 p-4 hover:bg-[#EFF3F8] cursor-pointer border-b" onClick={()=>selectConversation(item)}>
      <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-200 text-lg">
        {item.icon}
      </div>

      <div className="flex-1">
        <p className="font-medium">{item.name}</p>
        <p className="text-gray-600 text-sm truncate">{item.message}</p>
      </div>

      <div className="text-xs text-gray-500">{item.time}</div>
    </div>
  );
};

export default ChatListItem;
