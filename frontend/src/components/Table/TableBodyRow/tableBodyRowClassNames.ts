import { FOCUS_VISIBLE_CLASS_NAME } from '../../../shared/a11y/focusVisibleClassName'

/** Leading "#" cell. */
export const rowNumberCellClassName = 'px-4 py-3 text-slate-500'

/** Domain data cells. */
export const bodyCellClassName = 'px-4 py-3 text-slate-800'

/** Row chrome: border always; pointer + hover + focus ring only when clickable. */
export function bodyRowClassName(isClickable: boolean): string {
  if (isClickable) {
    return `border-t border-slate-100 cursor-pointer hover:bg-slate-50 ${FOCUS_VISIBLE_CLASS_NAME}`
  }

  return 'border-t border-slate-100'
}
