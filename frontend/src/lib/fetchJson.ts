export class HttpError extends Error {
  constructor(readonly status: number) {
    super(`API request failed (HTTP ${status})`);
  }
}

export async function fetchJson<T>(
  path: string,
  init?: RequestInit,
): Promise<T> {
  const response = await fetch(`${process.env.API_BASE_URL}${path}`, init);
  if (!response.ok) {
    throw new HttpError(response.status);
  }
  return response.json();
}
