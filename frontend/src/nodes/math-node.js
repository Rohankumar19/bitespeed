// math-node.js
import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const MathNode = ({ id, data }) => {
  const [operation, setOperation] = useState(data?.operation || 'add');
  const [value, setValue] = useState(data?.value || '0');

  const handleOperationChange = (e) => {
    setOperation(e.target.value);
  };

  const handleValueChange = (e) => {
    setValue(e.target.value);
  };

  const fieldClass = "w-full px-2 py-1 text-xs rounded border bg-slate-800/60 text-slate-100 placeholder-slate-400 border-slate-600 focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500/60";

  return (
    <BaseNode
      id={id}
      title="Math"
      icon="🧮"
      inputHandles={[{ id: `${id}-input` }]}
      outputHandles={[{ id: `${id}-result` }]}
    >
      <div className="space-y-2">
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">
            Operation:
          </label>
          <select 
            value={operation} 
            onChange={handleOperationChange}
            className={fieldClass}
          >
            <option value="add">Add</option>
            <option value="subtract">Subtract</option>
            <option value="multiply">Multiply</option>
            <option value="divide">Divide</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">
            Value:
          </label>
          <input 
            type="number" 
            value={value} 
            onChange={handleValueChange}
            className={fieldClass}
          />
        </div>
      </div>
    </BaseNode>
  );
}
