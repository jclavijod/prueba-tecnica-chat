import React, { useEffect, useState, useRef } from 'react';
import { socketService } from './services/socketService';
import { useChatStore } from './store/useChatStore';
import { Circle } from 'lucide-react';

function App() {
  const { messages, isConnected, userName, setConnected, addMessage, setUserName } = useChatStore();
  const [input, setInput] = useState('');
  const [editingName, setEditingName] = useState(false);
  const [tempName, setTempName] = useState(userName);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    socketService.connect();

    socketService.socket?.on('connect', () => setConnected(true));
    socketService.socket?.on('disconnect', () => setConnected(false));

    socketService.onMessage((msg) => {
      addMessage(msg);
    });

    return () => {
      socketService.disconnect();
    };
  }, []);

  // Bonus: Scroll automático
  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim()) {
      socketService.sendMessage(userName, input);
      setInput('');
    }
  };

  const handleNameSave = () => {
    if (tempName.trim()) {
      setUserName(tempName.trim());
    }
    setEditingName(false);
  };

  return (
    <div style={{ padding: '20px', maxWidth: '500px', margin: 'auto', fontFamily: 'sans-serif' }}>
      <h3>Chat Realtime (React + TS)</h3>

      {/* Indicador de Conexión */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '5px', marginBottom: '10px' }}>
        <Circle size={12} fill={isConnected ? '#22c55e' : '#ef4444'} color="transparent" />
        <span>Status: {isConnected ? 'Conectado' : 'Desconectado'}</span>
      </div>

      {/* Bonus: Nombre de usuario editable con persistencia */}
      <div style={{ marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
        <img
          src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${userName}`}
          style={{ width: '35px', height: '35px', borderRadius: '50%', background: '#eee' }}
        />
        {editingName ? (
          <>
            <input
              value={tempName}
              onChange={(e) => setTempName(e.target.value)}
              style={{ padding: '4px', width: '150px' }}
            />
            <button onClick={handleNameSave} style={{ padding: '4px 8px', cursor: 'pointer' }}>✔</button>
          </>
        ) : (
          <>
            <strong>{userName}</strong>
            <button onClick={() => setEditingName(true)} style={{ padding: '4px 8px', cursor: 'pointer', fontSize: '12px' }}>✏️ Editar</button>
          </>
        )}
      </div>

      {/* Lista de Mensajes */}
      <div style={{ height: '300px', border: '1px solid #ccc', overflowY: 'scroll', padding: '10px', marginBottom: '10px', borderRadius: '8px' }}>
        {messages.map((m) => (
          <div key={m.id} style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
            {/* Bonus: Avatar */}
            <img
              src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${m.userName}`}
              style={{ width: '30px', height: '30px', borderRadius: '50%', background: '#eee', flexShrink: 0 }}
            />
            <div>
              <strong>{m.userName}:</strong> {m.text}
              <div style={{ fontSize: '10px', color: '#888' }}>{m.time}</div>
            </div>
          </div>
        ))}
        <div ref={scrollRef} />
      </div>

      {/* Formulario */}
      <form onSubmit={handleSend} style={{ display: 'flex', gap: '5px' }}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Escribir mensaje..."
          style={{ flex: 1, padding: '8px' }}
        />
        <button type="submit" style={{ padding: '8px 15px', cursor: 'pointer' }}>Enviar</button>
      </form>
    </div>
  );
}

export default App;