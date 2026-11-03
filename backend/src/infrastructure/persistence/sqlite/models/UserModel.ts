/**
 * Sequelize model for the `users` table.
 * Maps persistence rows; domain `User` mapping happens in the repository.
 */
import { DataTypes, Model, type Optional } from 'sequelize'
import type { ServiceLevel } from '../../../../domain/User'
import { sequelize } from '../sequelize'

type UserAttributes = {
  id: string
  name: string
  registrationDate: Date
  country: string
  serviceLevel: ServiceLevel
}

// All fields required on create (no DB-generated defaults)
type UserCreationAttributes = Optional<UserAttributes, never>

export class UserModel extends Model<UserAttributes, UserCreationAttributes> implements UserAttributes {
  declare id: string
  declare name: string
  declare registrationDate: Date
  declare country: string
  declare serviceLevel: ServiceLevel
}

UserModel.init(
  {
    id: {
      type: DataTypes.STRING,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    // Business registration date (not Sequelize createdAt)
    registrationDate: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    country: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    // Constrained to domain ServiceLevel values
    serviceLevel: {
      type: DataTypes.ENUM('basic', 'premium', 'elite'),
      allowNull: false,
    },
  },
  {
    sequelize,
    tableName: 'users',
    // Domain has no createdAt/updatedAt — only registrationDate above
    timestamps: false,
    indexes: [{ unique: true, fields: ['id'] }],
  },
)
