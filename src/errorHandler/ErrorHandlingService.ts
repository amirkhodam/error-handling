import { useEventBus } from '@/utils/event-bus/EventBus'
import { messageType } from '@/types/message.interface'
import type { IErrorTranslate, IErrorHandlingStrategy } from './error-handling.interface'
import { translator } from './translate/TranslationService'

export type ErrorHandlingStrategy = 'toast' | 'console' | 'silent' | 'translate' | 'custom' | string

type ErrorTranslateReturn<T extends ErrorHandlingStrategy> = T extends 'translate'
  ? IErrorTranslate
  : void

export interface ErrorHandlingMessageOptions {
  prefix?: string
  default?: string
  inline?: boolean
}

export interface ErrorHandlingObjectOptions {
  strategy: ErrorHandlingStrategy
  severity?: 'error' | 'warn' | 'info' | 'success'
  summary?: string
  detail?: string
  life?: number
  closable?: boolean
  group?: string
  customCallback?: (error: any, options: ErrorHandlingOptions) => any
}

export type ErrorHandlingOptions = ErrorHandlingObjectOptions & ErrorHandlingMessageOptions

export class ErrorHandlingService {
  private static instance: ErrorHandlingService
  private eventBus = useEventBus()
  private strategies: Map<string, IErrorHandlingStrategy> = new Map()

  private constructor() {
    this.initializeDefaultStrategies()
  }

  public static getInstance(): ErrorHandlingService {
    if (!ErrorHandlingService.instance) {
      ErrorHandlingService.instance = new ErrorHandlingService()
    }
    return ErrorHandlingService.instance
  }

  private initializeDefaultStrategies(): void {
    // Register default strategies
    this.addStrategy({
      name: 'toast',
      execute: (error: any, options: ErrorHandlingOptions) => {
        this.handleToastError(error, options)
      }
    })

    this.addStrategy({
      name: 'console',
      execute: (error: any, options: ErrorHandlingOptions) => {
        this.handleConsoleError(error)
      }
    })

    this.addStrategy({
      name: 'silent',
      execute: (error: any, options: ErrorHandlingOptions) => {
        // Do nothing, silently continue
      }
    })

    this.addStrategy({
      name: 'translate',
      execute: (error: any, options: ErrorHandlingOptions) => {
        return this.handleTranslateError(error, options)
      }
    })

    this.addStrategy({
      name: 'custom',
      execute: (error: any, options: ErrorHandlingOptions) => {
        if (options.customCallback) {
          return options.customCallback(error, options)
        }
        // Fallback to console if no custom callback provided
        this.handleConsoleError(error)
      }
    })
  }

  public addStrategy(strategy: IErrorHandlingStrategy): void {
    this.strategies.set(strategy.name, strategy)
  }

  public removeStrategy(strategyName: string): boolean {
    return this.strategies.delete(strategyName)
  }

  public getStrategy(strategyName: string): IErrorHandlingStrategy | undefined {
    return this.strategies.get(strategyName)
  }

  public getAvailableStrategies(): string[] {
    return Array.from(this.strategies.keys())
  }

  public handleError<T extends ErrorHandlingStrategy>(
    error: any,
    options: ErrorHandlingOptions & { strategy: T }
  ): ErrorTranslateReturn<T> {
    const strategy = this.strategies.get(options.strategy)
    
    if (!strategy) {
      // Fallback to console logging if strategy is not found
      this.handleConsoleError(error)
      return undefined as ErrorTranslateReturn<T>
    }

    const translatedError = this.handleTranslateError(error, options)
    const result = strategy.execute(translatedError, options)

    // Handle special case for translate strategy
    if (options.strategy === 'translate') {
      return result as ErrorTranslateReturn<T>
    }

    return undefined as ErrorTranslateReturn<T>
  }

  private handleToastError(error: any, options: ErrorHandlingOptions): void {
    this.eventBus.emit('toast.add', {
      severity: options.severity || messageType.error,
      summary: options.summary || 'Error',
      detail: options.detail || error.translate,
      life: options.life || 5000,
      closable: options.closable,
      group: options.group
    })
  }

  private handleConsoleError(error: any): void {
    console.error('Error occurred:', error)
  }

  private handleTranslateError(error: any, options: ErrorHandlingOptions): IErrorTranslate {
    return translator.translateError(error, options)
  }
}

// Export a singleton instance
export const errorHandler = ErrorHandlingService.getInstance()
