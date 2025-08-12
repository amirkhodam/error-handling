export enum messageType {
  success = 'success',
  info = 'info',
  warn = 'warn',
  error = 'error'
}

export interface ToastMessage {
  severity: messageType
  summary: string
  detail?: string
  life?: number
  closable?: boolean
  group?: string
}
