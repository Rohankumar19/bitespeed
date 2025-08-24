# Bitespeed

A visual pipeline editor with draggable nodes, built with React and FastAPI, featuring a modern gradient-based UI design.

## Features

### Part 1: Node Abstraction
- BaseNode component for reusable node logic
- 9 node types: Input, Output, LLM, Text, Math, API, Timer, Decision, Webhook
- Consistent styling across all nodes

### Part 2: Gradient Theme Design
- Modern gradient background
- Glass morphism effects
- Responsive design with Tailwind CSS

### Part 3: Enhanced TextNode
- Dynamic sizing textarea
- Variable detection with {{ variable }} format
- Dynamic input handles based on detected variables

### Part 4: Backend Integration
- DAG validation using Kahn's algorithm
- Pipeline analysis (nodes/edges count)
- FastAPI backend with REST API

## Setup

### Frontend
```bash
cd frontend
npm install
npm start
```

### Backend
```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install fastapi uvicorn
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

## Usage
1. Drag nodes from toolbar to canvas
2. Connect nodes to create pipelines
3. Configure node parameters
4. Click "Submit Pipeline" to validate
5. View DAG validation results 
