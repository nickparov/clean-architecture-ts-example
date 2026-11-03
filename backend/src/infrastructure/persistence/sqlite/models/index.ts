/**
 * Sequelize model barrel + associations.
 * Importing this file registers User ↔ Transaction relations on the shared instance.
 */
import { TransactionModel } from './TransactionModel'
import { UserModel } from './UserModel'

// One user has many transactions (FK: transactions.userId → users.id)
UserModel.hasMany(TransactionModel, {
  foreignKey: 'userId',
  sourceKey: 'id',
  as: 'transactions',
})

// Each transaction belongs to one user (inverse of hasMany above)
TransactionModel.belongsTo(UserModel, {
  foreignKey: 'userId',
  targetKey: 'id',
  as: 'user',
})

export { TransactionModel, UserModel }
