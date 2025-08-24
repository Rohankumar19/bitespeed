// submit.js

const API_BASE =
  process.env.REACT_APP_API_BASE?.replace(/\/+$/, "") || "http://127.0.0.1:8000";

function toArray(x) {
  return Array.isArray(x) ? x : [];
}

function toPayload(nodes, edges) {
  const n = toArray(nodes).map((node) => ({ id: String(node?.id ?? "") }));
  const e = toArray(edges).map((edge) => ({
    source: String(edge?.source ?? ""),
    target: String(edge?.target ?? ""),
  }));
  return { nodes: n, edges: e };
}

async function postWithTimeout(url, body, { timeoutMs = 10000 } = {}) {
  const controller = new AbortController();
  const t = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal: controller.signal,
    });
    const text = await res.text();
    let data;
    try { data = text ? JSON.parse(text) : {}; } catch { data = { message: text }; }
    if (!res.ok) {
      const msg = data?.message || data?.detail || `Request failed: ${res.status}`;
      throw new Error(msg);
    }
    return data;
  } finally {
    clearTimeout(t);
  }
}

export async function submitPipeline(nodes, edges) {
  const payload = toPayload(nodes, edges);
  const data = await postWithTimeout(`${API_BASE}/pipelines/parse`, payload);
  window.alert(
    `Nodes: ${data.num_nodes}\nEdges: ${data.num_edges}\nIs DAG: ${data.is_dag ? "Yes ✅" : "No ❌"}`
  );
  return data;
}

export function SubmitButton({ nodes, edges, children = "Submit", ...props }) {
  // IMPORTANT: do not make this component `async`
  const handleClick = () => submitPipeline(nodes, edges);
  return (
    <button onClick={handleClick} {...props}>
      {children}
    </button>
  );
}
