import { userIdClassName } from './userIdClassNames'

type UserIdProps = {
  userId: string
}

export function UserId({ userId }: UserIdProps) {
  return <p className={userIdClassName}>User ID: {userId}</p>
}
