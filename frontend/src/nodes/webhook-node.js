// webhook-node.js
import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const WebhookNode = ({ id, data }) => {
  const [url, setUrl] = useState(data?.url || 'https://webhook.site/your-endpoint');
  const [method, setMethod] = useState(data?.method || 'POST');
  const [headers, setHeaders] = useState(data?.headers || '{"Content-Type": "application/json"}');

  const handleUrlChange = (e) => {
    setUrl(e.target.value);
  };

  const handleMethodChange = (e) => {
    setMethod(e.target.value);
  };

  const handleHeadersChange = (e) => {
    setHeaders(e.target.value);
  };

  const fieldClass = "w-full px-2 py-1 text-xs rounded border bg-slate-800/60 text-slate-100 placeholder-slate-400 border-slate-600 focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500/60";

  return (
    <BaseNode
      id={id}
      title="Webhook"
      icon="🔗"
      inputHandles={[{ id: `${id}-data` }]}
      outputHandles={[{ id: `${id}-response` }]}
    >
      <div className="space-y-2">
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">
            URL:
          </label>
          <input 
            type="text" 
            value={url} 
            onChange={handleUrlChange}
            className={fieldClass}
            placeholder="https://webhook.site/your-endpoint"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">
            Method:
          </label>
          <select 
            value={method} 
            onChange={handleMethodChange}
            className={fieldClass}
          >
            <option value="POST">POST</option>
            <option value="PUT">PUT</option>
            <option value="PATCH">PATCH</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">
            Headers:
          </label>
          <textarea 
            value={headers} 
            onChange={handleHeadersChange}
            className={`${fieldClass} resize-y`}
            rows="2"
            placeholder='{"Content-Type": "application/json"}'
          />
        </div>
      </div>
    </BaseNode>
  );
} 