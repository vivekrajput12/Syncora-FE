import React from "react";

const ChatHeader = () => {
  return (
    <div className="p-4 border-b bg-white flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 bg-blue-200 rounded-full flex items-center justify-center font-semibold text-blue-600">
          I
        </div>
        <h2 className="text-lg font-semibold">Invest online Dev</h2>
      </div>

      <button className="text-gray-500 hover:text-black text-xl">✕</button>
    </div>
  );
};

export default ChatHeader;
