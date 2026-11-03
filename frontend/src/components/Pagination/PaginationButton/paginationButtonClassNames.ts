import { FOCUS_VISIBLE_CLASS_NAME } from '../../../shared/a11y/focusVisibleClassName'

export function paginationButtonClassName(isActive: boolean): string {
  if (isActive) {
    return `min-w-9 rounded border px-3 py-1 text-sm border-slate-800 bg-slate-800 text-white ${FOCUS_VISIBLE_CLASS_NAME}`
  }

  return `min-w-9 rounded border px-3 py-1 text-sm border-slate-300 bg-white text-slate-700 hover:bg-slate-100 ${FOCUS_VISIBLE_CLASS_NAME}`
}
