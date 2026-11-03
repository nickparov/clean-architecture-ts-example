/**
 * Sequelize model for the `transactions` table.
 * Maps persistence rows; domain `Transaction` mapping happens in the repository.
 */
import { DataTypes, Model, type Optional } from 'sequelize'
import { sequelize } from '../sequelize'

type TransactionAttributes = {
  transactionId: string
  serviceId: string
  price: number
  serviceDate: Date
  userId: string
}

// All fields required on create (no DB-generated defaults)
type TransactionCreationAttributes = Optional<TransactionAttributes, never>

export class TransactionModel
  extends Model<TransactionAttributes, TransactionCreationAttributes>
  implements TransactionAttributes
{
  declare transactionId: string
  declare serviceId: string
  declare price: number
  declare serviceDate: Date
  declare userId: string
}

TransactionModel.init(
  {
    transactionId: {
      type: DataTypes.STRING,
      primaryKey: true,
    },
    serviceId: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    price: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
    },
    serviceDate: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    // Foreign key: each transaction row must point at an existing users.id
    // (association / relation helpers are wired in models/index.ts)
    userId: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  },
  {
    sequelize,
    tableName: 'transactions',
    timestamps: false,
    // Speeds up list-by-user queries (GET /api/transactions?userId=…)
    indexes: [{ fields: ['userId'] }],
  },
)
