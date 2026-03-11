import { create } from 'zustand';

interface Message {
  id: number;
  userName: string;
  text: string;
  time: string;
}

interface ChatState {
  messages: Message[];
  isConnected: boolean;
  userName: string;
  setConnected: (status: boolean) => void;
  addMessage: (msg: Message) => void;
  setUserName: (name: string) => void;
}

export const useChatStore = create<ChatState>((set) => ({
  // Bonus: Cargar mensajes guardados al iniciar
  messages: JSON.parse(localStorage.getItem('chat-messages') || '[]'),
  isConnected: false,
  userName: localStorage.getItem('chat-user') || 'User_' + Math.floor(Math.random() * 1000),
  
  setConnected: (status) => set({ isConnected: status }),
  
  addMessage: (msg) => set((state) => {
    const newMessages = [...state.messages, msg];
    // Bonus: Guardar en localStorage cada vez que llega un mensaje
    localStorage.setItem('chat-messages', JSON.stringify(newMessages));
    return { messages: newMessages };
  }),
  
  setUserName: (name: string) => {
    localStorage.setItem('chat-user', name);
    set({ userName: name });
  }
}));