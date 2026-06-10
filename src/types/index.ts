// User Types
export interface User {
  _id: string;
  name: string;
  createdAt?: Date;
  updatedAt?: Date;
}

// Message Types
export interface Message {
  role: "user" | "assistant" | "system";
  content: string;
  timestamp?: Date;
}

// Chat Types
export interface Chat {
  _id: string;
  userId: string;
  title: string;
  messages: Message[];
  createdAt?: Date;
  updatedAt?: Date;
}

// Memory Types
export type MemoryType = "identity" | "preference" | "fact" | "context";

export interface Memory {
  _id: string;
  userId: string;
  type: MemoryType;
  content: string;
  importance: number;
  createdAt?: Date;
  updatedAt?: Date;
}

// API Response Types
export interface ChatResponse {
  chatId: string;
  message: Message;
  memories: Memory[];
}

export interface ApiResponse<T> {
  status: string;
  data?: T;
  message?: string;
  error?: string;
}
