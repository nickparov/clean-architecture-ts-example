import type { AxiosInstance } from 'axios'
import type { Transaction } from '../../domain/Transaction'
import type { FetchTransactionsQuery } from '../../pages/TransactionsPage/types/FetchTransactionsQuery'
import type { PagedResult, RepoPort } from '../ports/RepoPort'

export class TransactionRepo implements RepoPort<FetchTransactionsQuery, Transaction> {
  private readonly http: AxiosInstance

  constructor(http: AxiosInstance) {
    this.http = http
  }

  async fetch(query: FetchTransactionsQuery): Promise<PagedResult<Transaction>> {
    const response = await this.http.get<PagedResult<Transaction>>('/api/transactions', {
      params: query,
    })

    return response.data
  }
}
