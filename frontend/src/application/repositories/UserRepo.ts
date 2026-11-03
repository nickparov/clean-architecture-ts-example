import type { AxiosInstance } from 'axios'
import type { User } from '../../domain/User'
import type { FetchUsersQuery } from '../../pages/UsersPage/types/FetchUsersQuery'
import type { PagedResult, RepoPort } from '../ports/RepoPort'

export class UserRepo implements RepoPort<FetchUsersQuery, User> {
  private readonly http: AxiosInstance

  constructor(http: AxiosInstance) {
    this.http = http
  }

  async fetch(query: FetchUsersQuery): Promise<PagedResult<User>> {
    const response = await this.http.get<PagedResult<User>>('/api/users', {
      params: query,
    })

    return response.data
  }

  async getById(id: string): Promise<User> {
    const response = await this.http.get<User>(`/api/users/${id}`)
    return response.data
  }
}
