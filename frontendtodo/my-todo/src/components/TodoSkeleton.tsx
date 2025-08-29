import React from "react";

const TodoSkeleton: React.FC = () => {
  return (
    <div className="w-full p-6 bg-white rounded-2xl shadow-[0px_4px_0px_0px_rgba(0,_0,_0,_0.2)] border border-gray-200 animate-pulse">
      <div className="w-full flex flex-col items-start justify-between p-4">
        <div className="h-6 w-1/3 bg-gray-300 rounded mb-2"></div>
        <div className="h-4 w-2/3 bg-gray-200 rounded"></div>
      </div>

      <div className="flex items-center justify-between mt-4">
        <div className="flex space-x-2">
          <div className="h-6 w-20 bg-gray-200 rounded"></div>
          <div className="h-6 w-20 bg-gray-200 rounded"></div>
        </div>
        <div className="flex space-x-2">
          <div className="h-6 w-6 bg-gray-300 rounded-full"></div>
          <div className="h-6 w-6 bg-gray-300 rounded-full"></div>
        </div>
      </div>
    </div>
  );
};

export default TodoSkeleton;
