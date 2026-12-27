export interface WledState {
  on: boolean;
  bri: number;
  ps: number;
  seg: Array<{
    id: number;
    fx: number;
    col: number[][];
  }>;
}

export interface PresetInfo {
  id: number;
  name: string;
}

async function get<T>(ip: string, path: string): Promise<T> {
  const response = await fetch(`http://${ip}/json${path}`, {
    signal: AbortSignal.timeout(5000),
  });
  if (!response.ok) throw new Error(`WLED ${response.status}: ${response.statusText}`);
  return response.json() as Promise<T>;
}

async function post(ip: string, path: string, body: object): Promise<void> {
  const response = await fetch(`http://${ip}/json${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(5000),
  });
  if (!response.ok) throw new Error(`WLED ${response.status}: ${response.statusText}`);
  // Intentionally not parsing response body — WLED may return empty or non-JSON on state changes
}

export async function getState(ip: string): Promise<WledState> {
  return get<WledState>(ip, "/state");
}

export async function setState(ip: string, patch: object): Promise<void> {
  await post(ip, "/state", patch);
}

export async function togglePower(ip: string): Promise<boolean> {
  const state = await getState(ip);
  const next = !state.on;
  await setState(ip, { on: next });
  return next;
}

export async function activatePreset(ip: string, presetId: number): Promise<void> {
  await post(ip, "/state", { ps: presetId });
}

export async function activateEffect(ip: string, effectId: number): Promise<void> {
  const state = await getState(ip);
  const segments = state.seg.map(segment => ({
    id: segment.id,
    fx: effectId
  }));
  await post(ip, "/state", { seg: segments });
}

export async function setColor(ip: string, r: number, g: number, b: number): Promise<void> {
  const state = await getState(ip);
  const segments = state.seg.map(segment => ({
    id: segment.id,
    col: [[r, g, b]]
  }));
  await post(ip, "/state", { seg: segments });
}

export async function setBrightness(ip: string, brightness: number): Promise<void> {
  await post(ip, "/state", { bri: Math.round(brightness) });
}

export async function getPresets(ip: string): Promise<PresetInfo[]> {
  const response = await fetch(`http://${ip}/presets.json`, { signal: AbortSignal.timeout(5000) });
  if (!response.ok) throw new Error(`WLED ${response.status}`);
  const data = await response.json() as Record<string, { n?: string }>;
  return Object.entries(data)
    .filter(([id, val]) => {
      const n = Number(id);
      return n > 0 && !isNaN(n) && typeof val === "object" && val !== null;
    })
    .map(([id, p]) => ({ id: Number(id), name: p.n || `Preset ${id}` }))
    .sort((a, b) => a.id - b.id);
}

export async function getEffects(ip: string): Promise<string[]> {
  return get<string[]>(ip, "/effects");
}
