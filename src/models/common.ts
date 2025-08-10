export interface Filter {
  page: number
  limit: number
  search?: string
}

export interface Pagination {
  page: number
  limit: number
  total: number
  totalPages: number
}

// Response with paginated array data
export interface ListResponse<T> {
  success: boolean
  data: {
    data: T[]
    pagination: Pagination
  }
}

// Response with single object data
export interface Response<T> {
  success: boolean
  data: T
}
