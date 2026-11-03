import axios from 'axios'

export function toErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    const responseError = error.response?.data?.error
    if (typeof responseError === 'string') {
      return responseError
    }

    return error.message
  }

  if (error instanceof Error) {
    return error.message
  }

  return 'Failed to load resource'
}
