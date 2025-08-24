# backend/main.py
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from typing import List, Set, Dict
from collections import deque

app = FastAPI()

# Allow local dev from React
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # tighten later if you want
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ---- Models ----
class Node(BaseModel):
    id: str = Field(..., min_length=1)

class Edge(BaseModel):
    source: str = Field(..., min_length=1)
    target: str = Field(..., min_length=1)

class Pipeline(BaseModel):
    nodes: List[Node]
    edges: List[Edge]

# ---- DAG check with Kahn's algorithm (topological sort) ----
def is_dag(nodes: List[Node], edges: List[Edge]) -> bool:
    node_ids: Set[str] = {n.id for n in nodes}
    # quick guard: reject edges pointing to unknown nodes
    for e in edges:
        if e.source not in node_ids or e.target not in node_ids:
            return False  # or raise; here we just say "not a valid DAG"

    # build graph
    adj: Dict[str, List[str]] = {nid: [] for nid in node_ids}
    indeg: Dict[str, int] = {nid: 0 for nid in node_ids}

    for e in edges:
        adj[e.source].append(e.target)
        indeg[e.target] += 1

    # queue all zero-indegree
    q = deque([n for n in node_ids if indeg[n] == 0])
    visited_count = 0

    while q:
        u = q.popleft()
        visited_count += 1
        for v in adj[u]:
            indeg[v] -= 1
            if indeg[v] == 0:
                q.append(v)

    # if we visited all nodes, no cycle
    return visited_count == len(node_ids)

# ---- Endpoint ----
@app.post("/pipelines/parse")
def parse_pipeline(pipeline: Pipeline):
    node_ids = {n.id for n in pipeline.nodes}

    # Validate edges reference existing nodes
    bad_edges = [
        e for e in pipeline.edges if e.source not in node_ids or e.target not in node_ids
    ]
    if bad_edges:
        raise HTTPException(
            status_code=400,
            detail={
                "message": "Edges reference unknown node ids.",
                "bad_edges": [{"source": e.source, "target": e.target} for e in bad_edges],
            },
        )

    result = {
        "num_nodes": len(pipeline.nodes),
        "num_edges": len(pipeline.edges),
        "is_dag": is_dag(pipeline.nodes, pipeline.edges),
    }
    return result
