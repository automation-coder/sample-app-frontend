import { env } from "../config/env";

export class ApiError extends Error {
  status: number;
  errors?: Record<string, string[]>;

  constructor(status: number, message: string, errors?: Record<string, string[]>) {
    super(message);
    this.status = status;
    this.errors = errors;
  }
}

interface ProblemDetails {
  title?: string;
  detail?: string;
  errors?: Record<string, string[]>;
}

export async function http<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${env.apiUrl}${path}`, {
    ...init,
    headers: { "Content-Type": "application/json", ...init?.headers },
  });

  if (!response.ok) {
    let problem: ProblemDetails = {};
    try {
      problem = (await response.json()) as ProblemDetails;
    } catch {
      // response body was not JSON
    }
    const firstValidationError = problem.errors ? Object.values(problem.errors)[0]?.[0] : undefined;
    throw new ApiError(
      response.status,
      firstValidationError ??
        problem.detail ??
        problem.title ??
        `Request failed (${response.status})`,
      problem.errors,
    );
  }

  if (response.status === 204) return undefined as T;
  return (await response.json()) as T;
}
