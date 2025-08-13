// Core exports
export { ErrorHandlingService, errorHandler } from './errorHandler/ErrorHandlingService'
export type { 
  ErrorHandlingStrategy, 
  ErrorHandlingOptions, 
  ErrorHandlingMessageOptions, 
  ErrorHandlingObjectOptions 
} from './errorHandler/ErrorHandlingService'

// Hook exports
export { useErrorHandler } from './errorHandler/useErrorHandler'

// Interface exports
export type { IErrorTranslate, IErrorResponse, IErrorHandlingStrategy } from './errorHandler/error-handling.interface'

// Translation exports
export { ErrorTranslator, translator } from './errorHandler/translate/TranslationService'
export type { TranslationOptions } from './errorHandler/translate/TranslationService'

// Strategy examples
export * from './errorHandler/examples/strategy-examples'

// Utility exports
export { EventBus, useEventBus } from './utils/event-bus/EventBus'
export type { EventCallback } from './utils/event-bus/EventBus'
export { ConvertError } from './utils/helpers'
export type { ConvertErrorOptions } from './utils/helpers'
export { messageType } from './types/message.interface'
export type { ToastMessage } from './types/message.interface'
