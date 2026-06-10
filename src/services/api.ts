import axios, { type AxiosInstance } from "axios";
import type { Chat, ChatResponse, Memory } from "../types/index.js";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

class ApiService {
  private api: AxiosInstance;

  constructor() {
    this.api = axios.create({
      baseURL: API_BASE_URL,
      timeout: 30000,
      headers: {
        "Content-Type": "application/json",
      },
    });

    // Request interceptor
    this.api.interceptors.request.use(
      (config) => {
        console.log(`📤 API Request: ${config.method?.toUpperCase()} ${config.url}`);
        return config;
      },
      (error) => {
        console.error("❌ Request error:", error);
        return Promise.reject(error);
      }
    );

    // Response interceptor
    this.api.interceptors.response.use(
      (response) => {
        console.log(`📥 API Response: ${response.status} ${response.config.url}`);
        return response;
      },
      (error) => {
        console.error("❌ Response error:", error.response?.data || error.message);
        return Promise.reject(error);
      }
    );
  }

  /**
   * Send a message to the chat
   */
  async sendMessage(userId: string, message: string, chatId?: string): Promise<ChatResponse> {
    const response = await this.api.post<{ status: string; data: ChatResponse }>("/chat/send", {
      userId,
      message,
      chatId,
    });
    return response.data.data;
  }

  /**
   * Get a specific chat
   */
  async getChat(chatId: string, userId: string): Promise<Chat> {
    const response = await this.api.get<{ status: string; data: Chat }>(`/chat/${chatId}`, {
      params: { userId },
    });
    return response.data.data;
  }

  /**
   * Get all chats for a user
   */
  async getUserChats(userId: string): Promise<Chat[]> {
    const response = await this.api.get<{ status: string; data: Chat[] }>(
      `/chat/user/${userId}`
    );
    return response.data.data;
  }

  /**
   * Delete a chat
   */
  async deleteChat(chatId: string, userId: string): Promise<void> {
    await this.api.delete(`/chat/${chatId}`, {
      params: { userId },
    });
  }

  /**
   * Get user memories
   */
  async getUserMemories(userId: string, limit: number = 10): Promise<Memory[]> {
    const response = await this.api.get<{ status: string; data: Memory[] }>(
      `/chat/memories/${userId}`,
      {
        params: { limit },
      }
    );
    return response.data.data;
  }

  /**
   * Clear user memories
   */
  async clearMemories(userId: string): Promise<void> {
    await this.api.delete(`/chat/memories/${userId}`);
  }
}

export const apiService = new ApiService();
