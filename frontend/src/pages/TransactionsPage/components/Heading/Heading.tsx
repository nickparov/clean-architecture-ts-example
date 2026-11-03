import { Link } from 'react-router-dom'
import {
  backLinkClassName,
  headingClassName,
  headingRowClassName,
} from './headingClassNames'

export function Heading() {
  return (
    <div className={headingRowClassName}>
      <h1 className={headingClassName}>Transactions</h1>
      <Link to="/users" className={backLinkClassName} aria-label="Back to users list">
        Back to users
      </Link>
    </div>
  )
}
