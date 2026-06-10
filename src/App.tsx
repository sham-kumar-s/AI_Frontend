import { useEffect } from "react";
import { ChatProvider, useChat } from "./context/ChatContext.js";
import { ChatWindow } from "./components/ChatWindow.js";
import { ConversationList } from "./components/ConversationList.js";
import { MemoriesSidebar } from "./components/MemoriesSidebar.js";
import { UserSettings } from "./components/UserSettings.js";
import { useLocalStorage } from "./hooks/useLocalStorage.js";
import "./App.css";

const AppLayout = () => {
  const { userId, setUserId } = useChat();
  const [storedUserId] = useLocalStorage("userId", "");

  useEffect(() => {
    if (storedUserId && !userId) {
      setUserId(storedUserId);
    }
  }, [storedUserId, userId, setUserId]);

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Left Sidebar - Conversations */}
      <div className="w-64 flex flex-col hidden sm:flex border-r border-gray-200 bg-white">
        <UserSettings />
        <ConversationList />
      </div>

      {/* Middle - Chat Window */}
      <div className="flex-1 flex flex-col">
        <ChatWindow />
      </div>

      {/* Right Sidebar - Memories */}
      <div className="w-80 flex-col hidden lg:flex border-l border-gray-200 bg-gray-50">
        <MemoriesSidebar />
      </div>
    </div>
  );
};

function App() {
  return (
    <ChatProvider>
      <AppLayout />
    </ChatProvider>
  );
}

export default App;
