import { FOCUS_VISIBLE_CLASS_NAME } from '../../../shared/a11y/focusVisibleClassName'

/** Header cell chrome: pointer + hover + focus ring when sortable. */
export function headerCellClassName(isClickable: boolean): string {
  if (isClickable) {
    return `px-4 py-3 font-medium cursor-pointer select-none hover:bg-slate-200 ${FOCUS_VISIBLE_CLASS_NAME}`
  }

  return 'px-4 py-3 font-medium'
}
