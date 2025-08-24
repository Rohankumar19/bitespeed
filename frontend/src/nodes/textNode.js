// textNode.js
import { useState, useEffect, useRef } from 'react';
import { BaseNode } from './BaseNode';

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || '{{input}}');
  const [detectedVariables, setDetectedVariables] = useState(new Set());
  const textareaRef = useRef(null);

  // Function to detect variables using regex
  const detectVariables = (text) => {
    const variableRegex = /{{\s*([\w$]+)\s*}}/g;
    const variables = new Set();
    let match;
    
    while ((match = variableRegex.exec(text)) !== null) {
      const variableName = match[1];
      // Check if it's a valid JS identifier
      if (/^[a-zA-Z_$][a-zA-Z0-9_$]*$/.test(variableName)) {
        variables.add(variableName);
      }
    }
    
    return variables;
  };

  // Auto-resize textarea
  const adjustTextareaSize = () => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
      textareaRef.current.style.width = 'auto';
      textareaRef.current.style.width = `${textareaRef.current.scrollWidth}px`;
    }
  };

  const handleTextChange = (e) => {
    const newText = e.target.value;
    setCurrText(newText);
    
    // Detect variables
    const variables = detectVariables(newText);
    setDetectedVariables(variables);
    
    // Adjust size after a short delay to ensure content is rendered
    setTimeout(adjustTextareaSize, 0);
  };

  // Adjust size on mount and when text changes
  useEffect(() => {
    adjustTextareaSize();
    const variables = detectVariables(currText);
    setDetectedVariables(variables);
  }, [currText]);

  const fieldClass = "w-full px-2 py-1 text-xs rounded border bg-slate-800/60 text-slate-100 placeholder-slate-400 border-slate-600 focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500/60 resize-none overflow-hidden";

  return (
    <BaseNode
      id={id}
      title="Text"
      icon="📝"
      inputHandles={Array.from(detectedVariables).map((variable, index) => ({
        id: `${id}-input-${variable}`,
        top: `${((index + 1) * 100) / (detectedVariables.size + 1)}%`
      }))}
      outputHandles={[{ id: `${id}-output` }]}
      styleOverrides={{
        width: 'auto',
        minWidth: 200,
        height: 'auto',
        minHeight: 80
      }}
    >
      <div>
        <label className="block text-xs font-medium text-gray-700 mb-1">
          Text:
        </label>
        <textarea 
          ref={textareaRef}
          value={currText} 
          onChange={handleTextChange}
          className={fieldClass}
          rows="1"
          style={{ minHeight: '20px' }}
        />
        {detectedVariables.size > 0 && (
          <div className="mt-2 text-xs text-slate-400">
            Variables: {Array.from(detectedVariables).join(', ')}
          </div>
        )}
      </div>
    </BaseNode>
  );
}
