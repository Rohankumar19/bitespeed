// llmNode.js
import { BaseNode } from './BaseNode';

export const LLMNode = ({ id, data }) => {
  return (
    <BaseNode
      id={id}
      title="LLM"
      icon="🤖"
      inputHandles={[
        { id: `${id}-system`, top: '33%' },
        { id: `${id}-prompt`, top: '67%' }
      ]}
      outputHandles={[{ id: `${id}-response` }]}
    >
      <div className="text-xs text-gray-600">
        This is a LLM node for processing text with AI models.
      </div>
    </BaseNode>
  );
}
