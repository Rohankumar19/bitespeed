// BaseNode.js
import React from 'react';
import { Handle, Position } from 'reactflow';

export const BaseNode = ({ 
  id, 
  title, 
  icon, 
  inputHandles = [], 
  outputHandles = [], 
  children, 
  styleOverrides = {},
  className = ""
}) => {
  return (
    <div 
      className={`bg-white/80 rounded-xl shadow-md backdrop-blur p-4 border border-gray-200 hover:shadow-lg transition-all duration-200 ${className}`}
      style={{ 
        width: styleOverrides.width || 200, 
        height: styleOverrides.height || 'auto',
        minHeight: 80,
        ...styleOverrides 
      }}
    >
      {/* Input Handles */}
      {inputHandles.map((handle, index) => (
        <Handle
          key={`input-${index}`}
          type="target"
          position={Position.Left}
          id={handle.id || `${id}-input-${index}`}
          style={{
            top: handle.top || `${((index + 1) * 100) / (inputHandles.length + 1)}%`,
            ...handle.style
          }}
        />
      ))}

      {/* Header */}
      <div className="flex items-center gap-2 mb-3">
        {icon && <span className="text-lg">{icon}</span>}
        <span className="text-neutral-900 font-semibold text-sm">{title}</span>
      </div>

      {/* Content */}
      <div className="space-y-2">
        {children}
      </div>

      {/* Output Handles */}
      {outputHandles.map((handle, index) => (
        <Handle
          key={`output-${index}`}
          type="source"
          position={Position.Right}
          id={handle.id || `${id}-output-${index}`}
          style={{
            top: handle.top || `${((index + 1) * 100) / (outputHandles.length + 1)}%`,
            ...handle.style
          }}
        />
      ))}
    </div>
  );
}; 