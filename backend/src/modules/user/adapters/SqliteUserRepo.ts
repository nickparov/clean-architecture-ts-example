/**
 * SQLite/Sequelize adapter for UserRepo.
 * Maps UserModel rows to domain User entities.
 */
import type { Order } from 'sequelize'
import type { User } from '../../../domain/User'
import { UserModel } from '../../../infrastructure/persistence/sqlite/models'
import type { FetchUsersInput } from '../useCases/fetchUsers/types/FetchUsersInput'
import type { FetchUsersOutput } from '../useCases/fetchUsers/types/FetchUsersOutput'
import type { UserRepo } from '../ports/UserRepo'

function toUser(model: UserModel): User {
  return {
    id: model.id,
    name: model.name,
    registrationDate: model.registrationDate,
    country: model.country,
    serviceLevel: model.serviceLevel,
  }
}

export class SqliteUserRepo implements UserRepo {
  async fetch(query: FetchUsersInput): Promise<FetchUsersOutput> {
    const order: Order = [[query.sortBy, query.sortOrder.toUpperCase()]]

    const { rows, count } = await UserModel.findAndCountAll({
      limit: query.limit,
      offset: query.offset,
      order,
    })

    return {
      data: rows.map(toUser),
      total: count,
      limit: query.limit,
      offset: query.offset,
    }
  }

  async findById(id: string): Promise<User | null> {
    const model = await UserModel.findByPk(id)

    if (!model) {
      return null
    }

    return toUser(model)
  }
}
