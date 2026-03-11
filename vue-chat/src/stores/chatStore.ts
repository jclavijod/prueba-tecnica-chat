import { defineStore } from 'pinia';
import { ref } from 'vue';

interface Message {
  id: number;
  userName: string;
  text: string;
  time: string;
}

export const useChatStore = defineStore('chat', () => {
  // Bonus: Cargar mensajes guardados
  const messages = ref<Message[]>(JSON.parse(localStorage.getItem('chat-messages') || '[]'));
  const isConnected = ref(false);
  const userName = ref(localStorage.getItem('chat-user') || 'VueUser_' + Math.floor(Math.random() * 1000));

  const setConnected = (status: boolean) => {
    isConnected.value = status;
  };

  const addMessage = (msg: Message) => {
    messages.value.push(msg);
    // Bonus: Persistencia de mensajes
    localStorage.setItem('chat-messages', JSON.stringify(messages.value));
  };

  const setUserName = (name: string) => {
    userName.value = name;
    localStorage.setItem('chat-user', name);
  };

  return { messages, isConnected, userName, setConnected, addMessage, setUserName };
});