# Error Handling Service

A flexible error handling service that supports multiple strategies for error processing, including custom callback functions.

## Features

- **Strategy Pattern**: Add custom error handling strategies
- **Multiple Built-in Strategies**: toast, console, silent, translate, custom
- **Custom Callbacks**: Define your own error handling logic
- **TypeScript Support**: Full type safety and IntelliSense
- **Singleton Pattern**: Global error handling instance

## Basic Usage

```typescript
import { errorHandler } from './ErrorHandlingService'

// Basic error handling
errorHandler.handleError(new Error('Something went wrong'), {
  strategy: 'toast',
  severity: 'error',
  summary: 'Error',
  detail: 'An error occurred'
})
```

## Built-in Strategies

### 1. Toast Strategy
Shows error messages as toast notifications.

```typescript
errorHandler.handleError(error, {
  strategy: 'toast',
  severity: 'error',
  summary: 'Error',
  detail: 'Something went wrong',
  life: 5000,
  closable: true
})
```

### 2. Console Strategy
Logs errors to the console.

```typescript
errorHandler.handleError(error, {
  strategy: 'console'
})
```

### 3. Silent Strategy
Handles errors silently without any visible output.

```typescript
errorHandler.handleError(error, {
  strategy: 'silent'
})
```

### 4. Translate Strategy
Translates and returns error information.

```typescript
const translatedError = errorHandler.handleError(error, {
  strategy: 'translate',
  prefix: 'Error: ',
  default: 'Unknown error occurred'
})
```

### 5. Custom Strategy
Use your own callback function for error handling.

```typescript
errorHandler.handleError(error, {
  strategy: 'custom',
  customCallback: (error, options) => {
    // Your custom error handling logic
    console.log('Custom error handling:', error)
    // Send to external service, log to file, etc.
    return 'Custom error processed'
  }
})
```

## Adding Custom Strategies

You can add your own strategies using the strategy pattern:

```typescript
import { errorHandler } from './ErrorHandlingService'
import type { IErrorHandlingStrategy } from './error-handling.interface'

// Define a custom strategy
const emailNotificationStrategy: IErrorHandlingStrategy = {
  name: 'email-notification',
  execute: (error, options) => {
    // Send error notification via email
    console.log('Sending email notification for error:', error)
    // Your email sending logic here
  }
}

// Add the strategy to the service
errorHandler.addStrategy(emailNotificationStrategy)

// Use the custom strategy
errorHandler.handleError(error, {
  strategy: 'email-notification',
  severity: 'error'
})
```

## Strategy Management

### List Available Strategies
```typescript
const availableStrategies = errorHandler.getAvailableStrategies()
console.log('Available strategies:', availableStrategies)
// Output: ['toast', 'console', 'silent', 'translate', 'custom', 'email-notification']
```

### Get Strategy Information
```typescript
const strategy = errorHandler.getStrategy('email-notification')
if (strategy) {
  console.log('Strategy found:', strategy.name)
}
```

### Remove Strategy
```typescript
const removed = errorHandler.removeStrategy('email-notification')
console.log('Strategy removed:', removed)
```

## Advanced Custom Strategy Examples

### 1. Logging Strategy
```typescript
const loggingStrategy: IErrorHandlingStrategy = {
  name: 'file-logging',
  execute: (error, options) => {
    const logEntry = {
      timestamp: new Date().toISOString(),
      error: error.message,
      stack: error.stack,
      severity: options.severity || 'error'
    }
    
    // Write to file or send to logging service
    console.log('Logging error to file:', logEntry)
  }
}

errorHandler.addStrategy(loggingStrategy)
```

### 2. Analytics Strategy
```typescript
const analyticsStrategy: IErrorHandlingStrategy = {
  name: 'analytics',
  execute: (error, options) => {
    // Send error to analytics service
    const analyticsData = {
      event: 'error_occurred',
      error_type: error.name,
      error_message: error.message,
      severity: options.severity,
      user_id: getCurrentUserId(), // Your user identification logic
      timestamp: Date.now()
    }
    
    // Send to analytics service (Google Analytics, Mixpanel, etc.)
    analytics.track('error_occurred', analyticsData)
  }
}

errorHandler.addStrategy(analyticsStrategy)
```

### 3. Retry Strategy
```typescript
const retryStrategy: IErrorHandlingStrategy = {
  name: 'retry',
  execute: async (error, options) => {
    const maxRetries = options.maxRetries || 3
    const retryDelay = options.retryDelay || 1000
    
    for (let attempt = 1; attempt <= maxRetries; attempt++) {
      try {
        // Attempt the operation again
        const result = await retryOperation()
        console.log(`Operation succeeded on attempt ${attempt}`)
        return result
      } catch (retryError) {
        if (attempt === maxRetries) {
          console.error(`Operation failed after ${maxRetries} attempts`)
          throw retryError
        }
        
        console.log(`Attempt ${attempt} failed, retrying in ${retryDelay}ms...`)
        await new Promise(resolve => setTimeout(resolve, retryDelay))
      }
    }
  }
}

errorHandler.addStrategy(retryStrategy)
```

## TypeScript Support

The service provides full TypeScript support with proper type inference:

```typescript
// Type-safe error handling
const result = errorHandler.handleError(error, {
  strategy: 'translate' // TypeScript knows this returns IErrorTranslate
})

// Custom strategy with proper typing
const typedStrategy: IErrorHandlingStrategy = {
  name: 'typed-handler',
  execute: (error: Error, options: ErrorHandlingOptions) => {
    // TypeScript provides full type information
    return {
      processed: true,
      timestamp: new Date(),
      errorType: error.constructor.name
    }
  }
}
```

## Best Practices

1. **Strategy Naming**: Use descriptive names for your custom strategies
2. **Error Context**: Pass relevant context through the options parameter
3. **Fallback Handling**: Always provide fallback behavior for unexpected errors
4. **Async Operations**: Handle asynchronous operations properly in your strategies
5. **Resource Cleanup**: Clean up resources in your custom strategies when needed

## Migration from Previous Version

If you're upgrading from a previous version, the existing API remains compatible. The strategy pattern is an enhancement that doesn't break existing code:

```typescript
// Old way (still works)
errorHandler.handleError(error, { strategy: 'toast' })

// New way with custom callback
errorHandler.handleError(error, {
  strategy: 'custom',
  customCallback: (error, options) => {
    // Your custom logic
  }
})
```
