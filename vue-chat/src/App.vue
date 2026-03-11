<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch, nextTick } from 'vue';
import { socketService } from './services/socketService';
import { useChatStore } from './stores/chatStore';
import { Circle } from 'lucide-vue-next';

const chatStore = useChatStore();
const input = ref('');
const editingName = ref(false);
const tempName = ref(chatStore.userName);
const scrollRef = ref<HTMLElement | null>(null);

// Bonus: Scroll automático
watch(() => chatStore.messages.length, async () => {
  await nextTick();
  if (scrollRef.value) {
    scrollRef.value.scrollTop = scrollRef.value.scrollHeight;
  }
});

onMounted(() => {
  socketService.connect();
  socketService.socket?.on('connect', () => chatStore.setConnected(true));
  socketService.socket?.on('disconnect', () => chatStore.setConnected(false));
  socketService.onMessage((msg) => chatStore.addMessage(msg));
});

onUnmounted(() => {
  socketService.disconnect();
});

const handleSend = () => {
  if (input.value.trim()) {
    socketService.sendMessage(chatStore.userName, input.value);
    input.value = '';
  }
};

const handleNameSave = () => {
  if (tempName.value.trim()) {
    chatStore.setUserName(tempName.value.trim());
  }
  editingName.value = false;
};
</script>

<template>
  <div class="chat-container">
    <h3>Chat Realtime (Vue 3 + TS)</h3>

    <!-- Indicador de Conexión -->
    <div class="status-bar">
      <Circle
        :size="12"
        :fill="chatStore.isConnected ? '#22c55e' : '#ef4444'"
        color="transparent"
      />
      <span>Status: {{ chatStore.isConnected ? 'Conectado' : 'Desconectado' }}</span>
    </div>

    <!-- Bonus: Avatar + Nombre editable -->
    <div class="user-bar">
      <img
        :src="`https://api.dicebear.com/7.x/avataaars/svg?seed=${chatStore.userName}`"
        class="avatar-lg"
      />
      <template v-if="editingName">
        <input v-model="tempName" class="name-input" />
        <button @click="handleNameSave" class="btn-sm">✔</button>
      </template>
      <template v-else>
        <strong>{{ chatStore.userName }}</strong>
        <button @click="editingName = true" class="btn-sm">✏️ Editar</button>
      </template>
    </div>

    <!-- Lista de Mensajes -->
    <div class="messages-box" ref="scrollRef">
      <div v-for="m in chatStore.messages" :key="m.id" class="message-row">
        <!-- Bonus: Avatar -->
        <img
          :src="`https://api.dicebear.com/7.x/avataaars/svg?seed=${m.userName}`"
          class="avatar"
        />
        <div class="content">
          <strong>{{ m.userName }}:</strong> {{ m.text }}
          <div class="time">{{ m.time }}</div>
        </div>
      </div>
    </div>

    <!-- Formulario -->
    <form @submit.prevent="handleSend" class="input-area">
      <input v-model="input" placeholder="Escribir mensaje..." class="chat-input" />
      <button type="submit" class="send-btn">Enviar</button>
    </form>
  </div>
</template>

<style scoped>
.chat-container { padding: 20px; max-width: 500px; margin: auto; font-family: sans-serif; }
.status-bar { display: flex; align-items: center; gap: 5px; margin-bottom: 10px; }
.user-bar { display: flex; align-items: center; gap: 8px; margin-bottom: 12px; }
.avatar-lg { width: 35px; height: 35px; border-radius: 50%; background: #eee; }
.avatar { width: 30px; height: 30px; border-radius: 50%; background: #eee; flex-shrink: 0; }
.name-input { padding: 4px; width: 150px; }
.btn-sm { padding: 4px 8px; cursor: pointer; font-size: 12px; }
.messages-box { height: 300px; border: 1px solid #ccc; overflow-y: auto; padding: 10px; margin-bottom: 10px; border-radius: 8px; }
.message-row { display: flex; align-items: flex-start; gap: 10px; margin-bottom: 10px; }
.content { display: flex; flex-direction: column; }
.time { font-size: 10px; color: #888; }
.input-area { display: flex; gap: 5px; }
.chat-input { flex: 1; padding: 8px; }
.send-btn { padding: 8px 15px; cursor: pointer; }
</style>