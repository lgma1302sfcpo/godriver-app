import { io } from "socket.io-client";

// ⚠️ coloque o IP e porta do seu backend (sem barra no final)
const socket = io("http://192.168.1.220:3333", {
    transports: ["websocket"],
});

export default socket;
