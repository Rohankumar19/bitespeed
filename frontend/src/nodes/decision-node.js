// decision-node.js
import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const DecisionNode = ({ id, data }) => {
  const [condition, setCondition] = useState(data?.condition || 'value > 0');
  const [operator, setOperator] = useState(data?.operator || '>');

  const handleConditionChange = (e) => {
    setCondition(e.target.value);
  };

  const handleOperatorChange = (e) => {
    setOperator(e.target.value);
  };

  const fieldClass = "w-full px-2 py-1 text-xs rounded border bg-slate-800/60 text-slate-100 placeholder-slate-400 border-slate-600 focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500/60";

  return (
    <BaseNode
      id={id}
      title="Decision"
      icon="🔀"
      inputHandles={[{ id: `${id}-value` }]}
      outputHandles={[
        { id: `${id}-true`, top: '25%' },
        { id: `${id}-false`, top: '75%' }
      ]}
    >
      <div className="space-y-2">
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">
            Operator:
          </label>
          <select 
            value={operator} 
            onChange={handleOperatorChange}
            className={fieldClass}
          >
            <option value=">">&gt;</option>
            <option value="<">&lt;</option>
            <option value=">=">&gt;=</option>
            <option value="<=">&lt;=</option>
            <option value="==">=</option>
            <option value="!=">!=</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">
            Condition:
          </label>
          <input 
            type="text" 
            value={condition} 
            onChange={handleConditionChange}
            className={fieldClass}
            placeholder="value > 0"
          />
        </div>
      </div>
    </BaseNode>
  );
} 