export class RequestError extends Error {
  constructor(
    message: string,
    readonly status: number
  ) {
    super(message);
  }
}

export async function request<T>(
  path: string,
  body?: object,
  account?: number
): Promise<T> {
  const response = await fetch("/api/" + path, {
    method: body ? "POST" : "GET",
    headers: {
      "X-LiftKit": "1",
      ...(body && { "Content-Type": "application/json" }),
      ...(account && { "X-Account": String(account) }),
    },
    body: body && JSON.stringify(body),
  }).catch(() => {
    throw new Error(
      "Cannot reach LiftKit. Check your connection and try again."
    );
  });
  if (!response.headers.get("content-type")?.includes("application/json")) {
    throw new Error("The LiftKit server is unavailable. Try again later.");
  }
  const data = await response.json();
  if (!response.ok) {
    if (account && response.status === 401)
      window.dispatchEvent(new Event("session-ended"));
    throw new RequestError(data.error, response.status);
  }
  return data;
}

export function message(error: unknown) {
  return error instanceof Error
    ? error.message
    : "Something went wrong. Try again.";
}
