import React, { useEffect, useRef } from "react";
import { useChat } from "../context/ChatContext.js";
import { Message } from "./Message.js";
import { ChatInput } from "./ChatInput.js";

export const ChatWindow: React.FC = () => {
  const { messages, loading, currentChat, error } = useChat();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  if (!currentChat) {
    return (
      <div className="flex flex-col items-center justify-center h-full bg-gradient-to-b from-indigo-50 to-white">
        <div className="text-center">
          <div className="text-6xl mb-4">💬</div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Welcome to AI Chat</h1>
          <p className="text-gray-600 mb-6">Start a new conversation or select one from the list</p>
          <div className="inline-block bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 cursor-pointer transition-colors">
            Create New Chat
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Header */}
      <div className="border-b border-gray-200 bg-gradient-to-r from-indigo-600 to-indigo-700 px-4 py-3">
        <h2 className="text-white font-semibold text-lg">{currentChat.title}</h2>
        <p className="text-indigo-100 text-xs">
          {messages.length} message{messages.length !== 1 ? "s" : ""}
        </p>
      </div>

      {/* Error message if any */}
      {error && (
        <div className="bg-red-50 border-b border-red-200 px-4 py-2">
          <p className="text-sm text-red-600">{error}</p>
        </div>
      )}

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-2">
        {messages.length === 0 ? (
          <div className="flex items-center justify-center h-full text-gray-500">
            <p>No messages yet. Start the conversation!</p>
          </div>
        ) : (
          messages.map((msg, idx) => {
            if (!msg) {
              console.warn("Undefined message at index", idx);
              return null;
            }
            return <Message key={idx} message={msg} index={idx} />;
          })
        )}
        {loading && (
          <div className="flex justify-start mb-4">
            <div className="bg-gray-200 text-gray-800 px-4 py-3 rounded-lg rounded-bl-none">
              <div className="flex gap-2 items-center">
                <div className="w-2 h-2 bg-gray-600 rounded-full animate-bounce" />
                <div className="w-2 h-2 bg-gray-600 rounded-full animate-bounce" style={{ animationDelay: "0.2s" }} />
                <div className="w-2 h-2 bg-gray-600 rounded-full animate-bounce" style={{ animationDelay: "0.4s" }} />
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <ChatInput />
    </div>
  );
};
