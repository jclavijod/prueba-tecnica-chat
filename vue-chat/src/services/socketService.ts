import { io, Socket } from 'socket.io-client';

const SOCKET_URL = 'http://localhost:3001';

class SocketService {
  public socket: Socket | null = null;

  connect() {
    this.socket = io(SOCKET_URL, {
      reconnection: true,
      reconnectionAttempts: 5,
      reconnectionDelay: 1000,
    });
  }

  disconnect() {
    if (this.socket) {
      this.socket.disconnect();
    }
  }

  sendMessage(userName: string, text: string) {
    this.socket?.emit('message', { userName, text });
  }

  onMessage(callback: (msg: any) => void) {
    this.socket?.off('message');
    this.socket?.on('message', callback);
  }
}

export const socketService = new SocketService();