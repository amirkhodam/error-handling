import { ErrorHandlingService, errorHandler } from '../errorHandler/ErrorHandlingService'
import { useEventBus } from '../utils/event-bus/EventBus'

describe('ErrorHandlingService', () => {
  let eventBus: ReturnType<typeof useEventBus>
  let emitSpy: jest.SpyInstance

  beforeEach(() => {
    eventBus = useEventBus()
    emitSpy = jest.spyOn(eventBus, 'emit')
  })

  afterEach(() => {
    jest.clearAllMocks()
  })

  describe('getInstance', () => {
    it('should return the same instance', () => {
      const instance1 = ErrorHandlingService.getInstance()
      const instance2 = ErrorHandlingService.getInstance()
      expect(instance1).toBe(instance2)
    })
  })

  describe('handleError', () => {
    it('should handle toast strategy', () => {
      const error = new Error('Test error')
      const options = {
        strategy: 'toast' as const,
        severity: 'error' as const,
        summary: 'Test Error',
        detail: 'Test error details'
      }

      errorHandler.handleError(error, options)

      expect(emitSpy).toHaveBeenCalledWith('toast.add', {
        severity: 'error',
        summary: 'Test Error',
        detail: expect.any(String),
        life: 5000,
        closable: undefined,
        group: undefined
      })
    })

    it('should handle console strategy', () => {
      const consoleSpy = jest.spyOn(console, 'error').mockImplementation()
      const error = new Error('Test error')
      const options = { strategy: 'console' as const }

      errorHandler.handleError(error, options)

      expect(consoleSpy).toHaveBeenCalledWith('Error occurred:', expect.any(Object))
      consoleSpy.mockRestore()
    })

    it('should handle silent strategy', () => {
      const error = new Error('Test error')
      const options = { strategy: 'silent' as const }

      const result = errorHandler.handleError(error, options)

      expect(result).toBeUndefined()
      expect(emitSpy).not.toHaveBeenCalled()
    })

    it('should handle translate strategy', () => {
      const error = new Error('Test error')
      const options = { strategy: 'translate' as const }

      const result = errorHandler.handleError(error, options)

      expect(result).toHaveProperty('message')
      expect(result).toHaveProperty('status')
      expect(result).toHaveProperty('error')
      expect(result).toHaveProperty('translate')
      expect(result).toHaveProperty('errorObject')
    })
  })
})
