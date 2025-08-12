// Vue-specific exports
export { useErrorHandler } from './errorHandler/useErrorHandler'

// Re-export core functionality for Vue users
export { ErrorHandlingService, errorHandler } from './errorHandler/ErrorHandlingService'
export type { 
  ErrorHandlingStrategy, 
  ErrorHandlingOptions, 
  ErrorHandlingMessageOptions, 
  ErrorHandlingObjectOptions 
} from './errorHandler/ErrorHandlingService'
export type { IErrorTranslate, IErrorResponse } from './errorHandler/error-handling.interface'
