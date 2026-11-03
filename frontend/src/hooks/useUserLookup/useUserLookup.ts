import { useEffect, useState } from 'react'
import type { UserRepo } from '../../application/repositories/UserRepo'
import {
  USER_LOOKUP_STATUS,
  type UserLookupStatus,
} from './types/userLookupStatus'

export function useUserLookup(userRepo: UserRepo, userId: string) {
  const [status, setStatus] = useState<UserLookupStatus>(USER_LOOKUP_STATUS.LOADING)

  useEffect(() => {
    let isCancelled = false

    setStatus(USER_LOOKUP_STATUS.LOADING)

    void userRepo
      .getById(userId)
      .then(() => {
        if (!isCancelled) {
          setStatus(USER_LOOKUP_STATUS.FOUND)
        }
      })
      .catch(() => {
        if (!isCancelled) {
          setStatus(USER_LOOKUP_STATUS.NOT_FOUND)
        }
      })

    return () => {
      isCancelled = true
    }
  }, [userId, userRepo])

  return {
    status,
    isLoading: status === USER_LOOKUP_STATUS.LOADING,
    isFound: status === USER_LOOKUP_STATUS.FOUND,
    isNotFound: status === USER_LOOKUP_STATUS.NOT_FOUND,
  }
}
