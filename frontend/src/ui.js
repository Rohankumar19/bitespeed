// ui.js
// Displays the drag-and-drop UI (props-based, no Zustand)
// --------------------------------------------------

import { useState, useRef, useCallback } from "react";
import ReactFlow, { Controls, Background, MiniMap } from "reactflow";
import { InputNode } from "./nodes/inputNode";
import { LLMNode } from "./nodes/llmNode";
import { OutputNode } from "./nodes/outputNode";
import { TextNode } from "./nodes/textNode";
import { MathNode } from "./nodes/math-node";
import { APINode } from "./nodes/api-node";
import { TimerNode } from "./nodes/timer-node";
import { DecisionNode } from "./nodes/decision-node";
import { WebhookNode } from "./nodes/webhook-node";
import "reactflow/dist/style.css";

const gridSize = 20;
const proOptions = { hideAttribution: true };

const nodeTypes = {
  customInput: InputNode,
  llm: LLMNode,
  customOutput: OutputNode,
  text: TextNode,
  math: MathNode,
  api: APINode,
  timer: TimerNode,
  decision: DecisionNode,
  webhook: WebhookNode,
};

export function PipelineUI({
  nodes,
  edges,
  onNodesChange,
  onEdgesChange,
  onConnect,
  addNode, // <-- from App
}) {
  const reactFlowWrapper = useRef(null);
  const [reactFlowInstance, setReactFlowInstance] = useState(null);

  // simple id generator
  const idSeq = useRef(1);
  const nextId = (type) => `${type}-${Date.now()}-${idSeq.current++}`;

  const getInitNodeData = (nodeID, type) => ({ id: nodeID, nodeType: `${type}` });

  const onDrop = useCallback(
    (event) => {
      event.preventDefault();
      const reactFlowBounds = reactFlowWrapper.current.getBoundingClientRect();

      const raw = event?.dataTransfer?.getData("application/reactflow");
      if (!raw) return;

      const appData = JSON.parse(raw);
      const type = appData?.nodeType;
      if (!type) return;

      const position = reactFlowInstance.project({
        x: event.clientX - reactFlowBounds.left,
        y: event.clientY - reactFlowBounds.top,
      });

      const nodeID = nextId(type);
      const newNode = {
        id: nodeID,
        type,
        position,
        data: getInitNodeData(nodeID, type),
      };

      addNode?.(newNode); // delegate to App
    },
    [reactFlowInstance, addNode]
  );

  const onDragOver = useCallback((event) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
  }, []);

  return (
    <div
      ref={reactFlowWrapper}
      className="w-full h-[70vh] bg-white/10 backdrop-blur-sm rounded-lg border border-white/20"
    >
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onDrop={onDrop}
        onDragOver={onDragOver}
        onInit={setReactFlowInstance}
        nodeTypes={nodeTypes}
        proOptions={proOptions}
        snapGrid={[gridSize, gridSize]}
        connectionLineType="smoothstep"
        className="bg-transparent"
      >
        <Background color="#ffffff20" gap={gridSize} />
        <Controls className="bg-white/80 backdrop-blur rounded-lg shadow-lg" />
        <MiniMap className="bg-white/80 backdrop-blur rounded-lg shadow-lg" />
      </ReactFlow>
    </div>
  );
}
