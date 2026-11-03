import { Navigate, Route, Routes } from 'react-router-dom'
import { TransactionRepo } from './application/repositories/TransactionRepo'
import { UserRepo } from './application/repositories/UserRepo'
import { TransactionsPage } from './pages/TransactionsPage/TransactionsPage'
import { UsersPage } from './pages/UsersPage/UsersPage'
import { axiosClient } from './shared/http/axiosClient'

// Note: We may move these repo adapters instantiations 
// to the separate compositor file but for the demo 
// purposes it's fine to have it here.

// Application Main Repo adapters
const userRepo = new UserRepo(axiosClient)
const transactionRepo = new TransactionRepo(axiosClient)

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/users" replace />} />
      <Route path="/users" element={<UsersPage userRepo={userRepo} />} />
      <Route
        path="/users/:userId/transactions"
        element={
          <TransactionsPage userRepo={userRepo} transactionRepo={transactionRepo} />
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
