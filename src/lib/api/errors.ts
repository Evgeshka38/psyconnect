import axios from 'axios';

interface ApiErrorResponse {
  message?: string | string[];
}

export function getApiErrorMessage(
  error: unknown,
  fallback = 'Something went wrong. Please try again.',
): string {
  if (axios.isAxiosError<ApiErrorResponse>(error)) {
    if (!error.response) {
      return 'Unable to connect to the server. Please try again.';
    }

    const message = error.response.data?.message;

    if (Array.isArray(message)) {
      return message.join('. ');
    }

    if (typeof message === 'string' && message.trim()) {
      return message;
    }
  }

  return fallback;
}

export function getApiErrorStatus(error: unknown): number | undefined {
  if (axios.isAxiosError(error)) {
    return error.response?.status;
  }

  return undefined;
}
