import React, { useState } from "react";
import { Send } from "lucide-react";

const MessageInput = (props) => {
  // const [message , setMessage] = useState("");
  
  // const sendMsg=()=>{
  //   sendPrivateMsg("ccd80762-ffb1-4964-86e0-d4cc2998da16" , message);
  //   console.log("message input ",message)
  // }
  return (
    <div className="p-4 border-t bg-white flex items-center gap-4">
      <input
        type="text"
        placeholder="Type a message…"
        className="flex-1 px-4 py-3 bg-[#F2F4F7] rounded-xl outline-none"
        onChange={(e)=>props.setMessage(e.target?.value)}
        value={props.message}
      />

      <button className="p-3 bg-blue-600 rounded-full text-white">
        <Send size={18} onClick={()=>props.sendMsg()}/>
      </button>
    </div>
  );
};

export default MessageInput;
