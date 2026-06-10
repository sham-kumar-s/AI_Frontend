import React, { createContext, useContext, useState, useCallback } from "react";
import type { Chat, Message, Memory } from "../types/index.js";
import { apiService } from "../services/api.js";

interface ChatContextType {
  // State
  userId: string | null;
  currentChat: Chat | null;
  chats: Chat[];
  messages: Message[];
  memories: Memory[];
  loading: boolean;
  error: string | null;

  // Actions
  setUserId: (userId: string) => void;
  sendMessage: (message: string) => Promise<void>;
  createNewChat: () => Promise<void>;
  loadChat: (chatId: string) => Promise<void>;
  loadChats: () => Promise<void>;
  loadMemories: () => Promise<void>;
  deleteCurrentChat: () => Promise<void>;
  clearAllMemories: () => Promise<void>;
  clearError: () => void;
}

const ChatContext = createContext<ChatContextType | undefined>(undefined);

export const ChatProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [userId, setUserId] = useState<string | null>(null);
  const [currentChat, setCurrentChat] = useState<Chat | null>(null);
  const [chats, setChats] = useState<Chat[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [memories, setMemories] = useState<Memory[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  const sendMessage = useCallback(
    async (message: string) => {
      if (!userId) {
        setError("User ID not set");
        return;
      }

      if (!message.trim()) {
        setError("Message cannot be empty");
        return;
      }

      setLoading(true);
      setError(null);

      try {
        // Add user message optimistically
        const userMsg: Message = {
          role: "user",
          content: message,
          timestamp: new Date(),
        };
        setMessages((prev) => [...prev, userMsg]);

        // Send to backend
        const response = await apiService.sendMessage(userId, message, currentChat?._id);

        // Update current chat
        if (!currentChat) {
          setCurrentChat({
            _id: response.chatId,
            userId,
            title: message.substring(0, 30),
            messages: [userMsg, response.message],
            createdAt: new Date(),
            updatedAt: new Date(),
          });
        } else {
          setCurrentChat((prev) => {
            if (!prev) return prev;
            return {
              ...prev,
              messages: [...prev.messages, userMsg, response.message],
              updatedAt: new Date(),
            };
          });
        }

        // Add assistant message
        setMessages((prev) => [...prev, response.message]);

        // Update memories
        setMemories(response.memories);

        // Refresh chats list - call directly to avoid stale closure
        const userChats = await apiService.getUserChats(userId);
        setChats(userChats);
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : "Failed to send message";
        setError(errorMessage);
        // Remove the optimistically added message on error
        setMessages((prev) => prev.slice(0, -1));
      } finally {
        setLoading(false);
      }
    },
    [userId, currentChat]
  );

  const createNewChat = useCallback(async () => {
    if (!userId) {
      setError("User ID not set");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const newChat: Chat = {
        _id: `temp_${Date.now()}`,
        userId,
        title: "New Chat",
        messages: [],
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      setCurrentChat(newChat);
      setMessages([]);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Failed to create chat";
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  }, [userId]);

  const loadChat = useCallback(
    async (chatId: string) => {
      if (!userId) {
        setError("User ID not set");
        return;
      }

      setLoading(true);
      setError(null);

      try {
        const chat = await apiService.getChat(chatId, userId);
        setCurrentChat(chat);
        setMessages(chat.messages);
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : "Failed to load chat";
        setError(errorMessage);
      } finally {
        setLoading(false);
      }
    },
    [userId]
  );

  const loadChats = useCallback(async () => {
    if (!userId) {
      setError("User ID not set");
      return;
    }

    try {
      const userChats = await apiService.getUserChats(userId);
      setChats(userChats);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Failed to load chats";
      console.error("Error loading chats:", errorMessage);
      // Don't set error for chats loading to avoid disrupting UX
    }
  }, [userId]);

  const loadMemories = useCallback(async () => {
    if (!userId) return;

    try {
      const userMemories = await apiService.getUserMemories(userId);
      setMemories(userMemories);
    } catch (err) {
      console.error("Failed to load memories:", err);
    }
  }, [userId]);

  const deleteCurrentChat = useCallback(async () => {
    if (!userId || !currentChat) {
      setError("No chat to delete");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      await apiService.deleteChat(currentChat._id, userId);
      setCurrentChat(null);
      setMessages([]);
      // Reload chats after deletion - call directly to avoid stale closure
      const userChats = await apiService.getUserChats(userId);
      setChats(userChats);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Failed to delete chat";
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  }, [userId, currentChat]);

  const clearAllMemories = useCallback(async () => {
    if (!userId) {
      setError("User ID not set");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      await apiService.clearMemories(userId);
      setMemories([]);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Failed to clear memories";
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  }, [userId]);

  const value: ChatContextType = {
    userId,
    currentChat,
    chats,
    messages,
    memories,
    loading,
    error,
    setUserId,
    sendMessage,
    createNewChat,
    loadChat,
    loadChats,
    loadMemories,
    deleteCurrentChat,
    clearAllMemories,
    clearError,
  };

  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>;
};

export const useChat = (): ChatContextType => {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error("useChat must be used within ChatProvider");
  }
  return context;
};
