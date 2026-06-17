import type { ApiResponse } from '../types'

const baseURL = '/api'

interface RequestOptions extends RequestInit {
  params?: Record<string, unknown>
  headers?: Record<string, string>
}

class ApiError extends Error {
  code: number
  data?: unknown

  constructor(message: string, code: number, data?: unknown) {
    super(message)
    this.name = 'ApiError'
    this.code = code
    this.data = data
  }
}

function buildQueryString(params: Record<string, unknown>): string {
  const searchParams = new URLSearchParams()
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      searchParams.append(key, String(value))
    }
  })
  const query = searchParams.toString()
  return query ? `?${query}` : ''
}

function getToken(): string | null {
  return localStorage.getItem('token')
}

async function request<T>(
  url: string,
  options: RequestOptions = {},
): Promise<T> {
  const { params, headers: customHeaders, ...fetchOptions } = options

  const fullUrl = `${baseURL}${url}${params ? buildQueryString(params) : ''}`

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...customHeaders,
  }

  const token = getToken()
  if (token) {
    headers.Authorization = `Bearer ${token}`
  }

  try {
    const response = await fetch(fullUrl, {
      ...fetchOptions,
      headers,
    })

    const contentType = response.headers.get('content-type')
    const isJson = contentType?.includes('application/json')

    let data: ApiResponse<T> | null = null
    if (isJson) {
      data = (await response.json()) as ApiResponse<T>
    }

    if (!response.ok) {
      const errorMessage = data?.message || `请求失败 (${response.status})`
      throw new ApiError(errorMessage, response.status, data?.data)
    }

    if (!data) {
      return undefined as T
    }

    if (data.code !== 0 && data.code !== 200) {
      throw new ApiError(data.message || '业务错误', data.code, data.data)
    }

    return data.data
  } catch (error) {
    if (error instanceof ApiError) {
      throw error
    }
    if (error instanceof Error) {
      throw new ApiError(error.message, -1)
    }
    throw new ApiError('网络错误，请稍后重试', -1)
  }
}

export const api = {
  get<T>(url: string, params?: Record<string, unknown>, options?: RequestOptions): Promise<T> {
    return request<T>(url, { ...options, method: 'GET', params })
  },

  post<T>(url: string, body?: unknown, options?: RequestOptions): Promise<T> {
    return request<T>(url, {
      ...options,
      method: 'POST',
      body: body ? JSON.stringify(body) : undefined,
    })
  },

  put<T>(url: string, body?: unknown, options?: RequestOptions): Promise<T> {
    return request<T>(url, {
      ...options,
      method: 'PUT',
      body: body ? JSON.stringify(body) : undefined,
    })
  },

  delete<T>(url: string, options?: RequestOptions): Promise<T> {
    return request<T>(url, { ...options, method: 'DELETE' })
  },
}

export { ApiError }
export type { RequestOptions }
