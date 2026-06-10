import React, { useEffect } from "react";
import { useChat } from "../context/ChatContext.js";
import type { Memory as MemoryType } from "../types/index.js";

export const MemoriesSidebar: React.FC = () => {
  const { memories, loadMemories, clearAllMemories, loading } = useChat();

  useEffect(() => {
    loadMemories();
  }, [loadMemories]);

  const getMemoryTypeIcon = (type: string): string => {
    const icons: Record<string, string> = {
      identity: "👤",
      preference: "⚙️",
      fact: "📝",
      context: "🔗",
    };
    return icons[type] || "💾";
  };

  const getMemoryTypeColor = (type: string): string => {
    const colors: Record<string, string> = {
      identity: "bg-blue-50 text-blue-700 border-blue-200",
      preference: "bg-purple-50 text-purple-700 border-purple-200",
      fact: "bg-green-50 text-green-700 border-green-200",
      context: "bg-yellow-50 text-yellow-700 border-yellow-200",
    };
    return colors[type] || "bg-gray-50 text-gray-700 border-gray-200";
  };

  const groupedMemories = memories.reduce(
    (acc, memory) => {
      if (!acc[memory.type]) {
        acc[memory.type] = [];
      }
      acc[memory.type].push(memory);
      return acc;
    },
    {} as Record<string, MemoryType[]>
  );

  return (
    <div className="flex flex-col h-full bg-gradient-to-b from-gray-50 to-white border-r border-gray-200">
      {/* Header */}
      <div className="p-4 border-b border-gray-200">
        <h3 className="font-semibold text-gray-800 mb-2">🧠 Memories</h3>
        <p className="text-xs text-gray-600">{memories.length} memory(ies) stored</p>
      </div>

      {/* Memories List */}
      <div className="flex-1 overflow-y-auto p-3 space-y-3">
        {memories.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-sm text-gray-500">No memories yet</p>
            <p className="text-xs text-gray-400 mt-1">Memories will appear here</p>
          </div>
        ) : (
          Object.entries(groupedMemories).map(([type, typeMemories]) => (
            <div key={type}>
              <h4 className="text-xs font-semibold text-gray-600 uppercase px-2 mb-2">
                {getMemoryTypeIcon(type)} {type}
              </h4>
              <div className="space-y-2">
                {typeMemories.map((memory) => (
                  <div
                    key={memory._id}
                    className={`p-2 rounded border text-xs ${getMemoryTypeColor(memory.type)}`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <p className="flex-1 line-clamp-3">{memory.content}</p>
                      <div className="flex-shrink-0 bg-white px-2 py-0.5 rounded text-xs font-semibold">
                        {memory.importance}/10
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Footer */}
      {memories.length > 0 && (
        <div className="border-t border-gray-200 p-3">
          <button
            onClick={clearAllMemories}
            disabled={loading}
            className="w-full text-xs bg-red-50 hover:bg-red-100 disabled:bg-gray-100 text-red-600 disabled:text-gray-600 px-3 py-1.5 rounded font-medium transition-colors"
          >
            {loading ? "Clearing..." : "Clear All"}
          </button>
        </div>
      )}
    </div>
  );
};
