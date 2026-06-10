import React, { useEffect, useState } from "react";
import { useChat } from "../context/ChatContext.js";
import type { Chat } from "../types/index.js";

export const ConversationList: React.FC = () => {
  const { chats, currentChat, loadChats, loadChat, createNewChat, deleteCurrentChat } =
    useChat();
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  useEffect(() => {
    loadChats();
  }, [loadChats]);

  const handleChatClick = (chat: Chat) => {
    loadChat(chat._id);
  };

  const handleDelete = async () => {
    await deleteCurrentChat();
    setShowDeleteConfirm(false);
  };

  const handleNewChat = async () => {
    await createNewChat();
  };

  return (
    <div className="flex flex-col h-full bg-white border-r border-gray-200">
      {/* Header */}
      <div className="p-4 border-b border-gray-200">
        <button
          onClick={handleNewChat}
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center justify-center gap-2"
        >
          <span>+</span>
          <span>New Chat</span>
        </button>
      </div>

      {/* Conversations List */}
      <div className="flex-1 overflow-y-auto">
        {chats.length === 0 ? (
          <div className="p-4 text-center text-gray-500 text-sm">
            <p>No conversations yet</p>
            <p className="text-xs mt-2">Start a new chat to begin</p>
          </div>
        ) : (
          <div className="space-y-1 p-2">
            {chats.map((chat) => (
              <div
                key={chat._id}
                onClick={() => handleChatClick(chat)}
                className={`p-3 rounded-lg cursor-pointer transition-colors group ${
                  currentChat?._id === chat._id
                    ? "bg-indigo-100 text-indigo-900"
                    : "hover:bg-gray-100 text-gray-700"
                }`}
              >
                <p className="font-medium text-sm truncate">{chat.title}</p>
                <p className="text-xs opacity-75">
                  {chat.messages.length} message{chat.messages.length !== 1 ? "s" : ""}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Footer Actions */}
      {currentChat && (
        <div className="border-t border-gray-200 p-4 space-y-2">
          <button
            onClick={() => setShowDeleteConfirm(true)}
            className="w-full bg-red-50 hover:bg-red-100 text-red-600 px-4 py-2 rounded-lg font-medium transition-colors text-sm"
          >
            Delete Chat
          </button>

          {/* Delete Confirmation Modal */}
          {showDeleteConfirm && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
              <div className="bg-white rounded-lg p-6 max-w-sm mx-4">
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Delete Chat?</h3>
                <p className="text-gray-600 text-sm mb-6">
                  This action cannot be undone. All messages in this chat will be deleted.
                </p>
                <div className="flex gap-3">
                  <button
                    onClick={() => setShowDeleteConfirm(false)}
                    className="flex-1 px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 font-medium transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleDelete}
                    className="flex-1 px-4 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700 font-medium transition-colors"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
