// inputNode.js
import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const InputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(data?.inputName || id.replace('customInput-', 'input_'));
  const [inputType, setInputType] = useState(data.inputType || 'Text');

  const handleNameChange = (e) => {
    setCurrName(e.target.value);
  };

  const handleTypeChange = (e) => {
    setInputType(e.target.value);
  };

  const fieldClass = "w-full px-2 py-1 text-xs rounded border bg-slate-800/60 text-slate-100 placeholder-slate-400 border-slate-600 focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500/60";

  return (
    <BaseNode
      id={id}
      title="Input"
      icon="📥"
      outputHandles={[{ id: `${id}-value` }]}
    >
      <div className="space-y-2">
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">
            Name:
          </label>
          <input 
            type="text" 
            value={currName} 
            onChange={handleNameChange}
            className={fieldClass}
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">
            Type:
          </label>
          <select 
            value={inputType} 
            onChange={handleTypeChange}
            className={fieldClass}
          >
            <option value="Text">Text</option>
            <option value="File">File</option>
          </select>
        </div>
      </div>
    </BaseNode>
  );
}
