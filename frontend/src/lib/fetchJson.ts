export async function fetchJson<T>(
  path: string,
  init?: RequestInit,
): Promise<T> {
  const response = await fetch(`${process.env.API_BASE_URL}${path}`, init);
  if (!response.ok) {
    throw new Error(`API request failed (HTTP ${response.status})`);
  }
  return response.json();
}
