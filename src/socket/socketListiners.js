import SockJS from "sockjs-client";
import { Client } from "@stomp/stompjs";

let stompClient = null;
let isConnected = false;

export const connectSocket = (userUid, onMsgReceived) => {
  if (stompClient && isConnected) {
    console.warn("Already connected to WebSocket");
    return;
  }

  const socket = new SockJS("http://localhost:8080/ws-live");

  stompClient = new Client({
    webSocketFactory: () => socket,
    reconnectDelay: 500, // reconnect after 500ms if disconnected
    debug: (str) => console.log("[STOMP]", str),
    onConnect: () => {
      console.log("✅ Connected to WebSocket");
      isConnected = true;

      stompClient.subscribe("/user/queue/messages", (message) => {
        try {
          console.log("checking msg ",message)
          const msg = JSON.parse(message.body);
          console.log("📩 Received:", msg);
          onMsgReceived(msg);
        } catch (err) {
          console.error("Failed to parse message", err);
        }
      });
    },
    onStompError: (frame) => {
      console.error("❌ STOMP error:", frame.headers["message"], frame.body);
    },
    onDisconnect: () => {
      console.log("⚠️ Disconnected from WebSocket");
      isConnected = false;
    },
  });

  stompClient.activate();
};


export const sendPrivateMsg = (receiverUid, msg) => {
  if (!stompClient || !isConnected) {
    console.warn("⚠️ Socket not connected yet. Cannot send message.");
    return;
  }

  const destination = `/app/chat/private/${receiverUid}`;

  stompClient.publish({
    destination,
    body: JSON.stringify(msg),
  });

  console.log("📤 Sent message to", receiverUid, ":", msg);
};
