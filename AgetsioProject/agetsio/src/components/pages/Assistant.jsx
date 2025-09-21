import React, { useState } from 'react';

const Assistant = () => {
  const [input, setInput] = useState('');
  const [chat, setChat] = useState([]);

  const sendMessage = () => {
    if (!input.trim()) return;

    const userMessage = { sender: 'you', text: input };
    const botReply = {
      sender: 'bot',
      text: `AI Assistant: "${input}" — interesting! 🤖`,
    };

    setChat((prevChat) => [...prevChat, userMessage, botReply]);
    setInput('');
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Chat with AI Assistant</h2>

      <div className="bg-gray-800 p-4 rounded h-64 overflow-y-auto mb-4">
        {chat.map((msg, index) => (
          <div
            key={index}
            className={`mb-2 ${
              msg.sender === 'you' ? 'text-right' : 'text-left'
            }`}
          >
            <span
              className={`inline-block px-3 py-2 rounded ${
                msg.sender === 'you'
                  ? 'bg-silver text-black'
                  : 'bg-gray-700 text-white'
              }`}
            >
              {msg.text}
            </span>
          </div>
        ))}
      </div>

      <div className="flex space-x-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask something..."
          className="flex-grow p-2 rounded bg-gray-700 text-white"
        />
        <button
          onClick={sendMessage}
          className="bg-silver text-black px-4 py-2 rounded"
        >
          Send
        </button>
      </div>
    </div>
  );
};

export default Assistant;
