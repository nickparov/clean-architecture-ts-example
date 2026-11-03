import { errorClassName } from './errorClassNames'

type ErrorProps = {
  message: string
}

export function Error({ message }: ErrorProps) {
  return <p className={errorClassName}>{message}</p>
}
