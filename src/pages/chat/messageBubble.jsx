import React from "react";

const MessageBubble = ({ sender, message, time, isOwn }) => {
  return (
    <div className={`flex flex-col max-w-[70%] ${isOwn ? "ml-auto items-end" : ""}`}>
      <p className="text-xs text-gray-500">{sender}</p>

      <div
        className={`px-4 py-2 rounded-2xl shadow-sm ${
          isOwn ? "bg-[#C7DBFF]" : "bg-white"
        }`}
      >
        {message}
      </div>

      <p className="text-xs text-gray-400 mt-1">{time}</p>
    </div>
  );
};

export default MessageBubble;
