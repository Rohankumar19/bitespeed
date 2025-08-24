// timer-node.js
import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const TimerNode = ({ id, data }) => {
  const [interval, setInterval] = useState(data?.interval || '1000');
  const [enabled, setEnabled] = useState(data?.enabled || false);

  const handleIntervalChange = (e) => {
    setInterval(e.target.value);
  };

  const handleEnabledChange = (e) => {
    setEnabled(e.target.checked);
  };

  const fieldClass = "w-full px-2 py-1 text-xs rounded border bg-slate-800/60 text-slate-100 placeholder-slate-400 border-slate-600 focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500/60";

  return (
    <BaseNode
      id={id}
      title="Timer"
      icon="⏰"
      outputHandles={[{ id: `${id}-trigger` }]}
    >
      <div className="space-y-2">
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">
            Interval (ms):
          </label>
          <input 
            type="number" 
            value={interval} 
            onChange={handleIntervalChange}
            className={fieldClass}
            min="100"
            step="100"
          />
        </div>
        <div className="flex items-center">
          <input 
            type="checkbox" 
            checked={enabled} 
            onChange={handleEnabledChange}
            className="mr-2 h-3 w-3 accent-violet-500 border-slate-600 bg-slate-800"
          />
          <label className="text-xs font-medium text-gray-700">
            Enabled
          </label>
        </div>
      </div>
    </BaseNode>
  );
}
