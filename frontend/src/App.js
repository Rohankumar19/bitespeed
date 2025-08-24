// App.js
import React from "react";
import ReactFlow, { useNodesState, useEdgesState, addEdge } from "reactflow";
import { PipelineToolbar } from "./toolbar";
import { PipelineUI } from "./ui";
import { SubmitButton } from "./submit";
import "reactflow/dist/style.css";

const initialNodes = [];
const initialEdges = [];

function App() {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  const onConnect = (params) => setEdges((eds) => addEdge(params, eds));
  const addNode = (node) => setNodes((nds) => nds.concat(node));

  return (
    <div
      className="min-h-screen text-white bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: "url('/vs-bg.jpg')" }}
    >
      <PipelineToolbar />

      <PipelineUI
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        addNode={addNode}
      />

      <div style={{ position: "fixed", right: 24, bottom: 24 }}>
        <SubmitButton nodes={nodes} edges={edges} />
      </div>
    </div>
  );
}

export default App;
