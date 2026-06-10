import React, { useState } from "react";
import { useChat } from "../context/ChatContext.js";

export const UserSettings: React.FC = () => {
  const { userId, setUserId } = useChat();
  const [tempUserId, setTempUserId] = useState(userId || "");
  const [isEditing, setIsEditing] = useState(false);

  const handleSave = () => {
    if (tempUserId.trim()) {
      setUserId(tempUserId);
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    setTempUserId(userId || "");
    setIsEditing(false);
  };

  if (!isEditing) {
    return (
      <div className="bg-white border-b border-gray-200 p-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-500 uppercase">Username</p>
            <p className="text-sm font-semibold text-gray-800 truncate">{userId || "Not set"}</p>
          </div>
          <button
            onClick={() => setIsEditing(true)}
            className="text-indigo-600 hover:text-indigo-700 text-sm font-medium"
          >
            Edit
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white border-b border-gray-200 p-4">
      <p className="text-xs text-gray-500 uppercase mb-2">Username</p>
      <input
        type="text"
        value={tempUserId}
        onChange={(e) => setTempUserId(e.target.value)}
        placeholder="Enter your username"
        className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 mb-3"
      />
      <div className="flex gap-2">
        <button
          onClick={handleSave}
          className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-1.5 rounded-lg text-sm font-medium transition-colors"
        >
          Save
        </button>
        <button
          onClick={handleCancel}
          className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors"
        >
          Cancel
        </button>
      </div>
    </div>
  );
};
