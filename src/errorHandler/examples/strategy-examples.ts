import { errorHandler } from '../ErrorHandlingService'
import type { IErrorHandlingStrategy } from '../error-handling.interface'

// Example 1: Simple Custom Strategy
const simpleCustomStrategy: IErrorHandlingStrategy = {
  name: 'simple-custom',
  execute: (error, options) => {
    console.log('Simple custom strategy executed:', {
      error: error.message,
      severity: options.severity,
      timestamp: new Date().toISOString()
    })
  }
}

// Example 2: Email Notification Strategy
const emailNotificationStrategy: IErrorHandlingStrategy = {
  name: 'email-notification',
  execute: (error, options) => {
    const emailData = {
      to: 'admin@example.com',
      subject: `Error Alert: ${options.severity || 'error'}`,
      body: `
        Error occurred at ${new Date().toISOString()}
        Message: ${error.message}
        Stack: ${error.stack}
        Severity: ${options.severity || 'error'}
      `
    }
    
    console.log('Sending email notification:', emailData)
    // In real implementation, you would send the email here
  }
}

// Example 3: Logging Strategy
const fileLoggingStrategy: IErrorHandlingStrategy = {
  name: 'file-logging',
  execute: (error, options) => {
    const logEntry = {
      timestamp: new Date().toISOString(),
      level: options.severity || 'error',
      message: error.message,
      stack: error.stack,
      metadata: {
        strategy: options.strategy,
        group: options.group
      }
    }
    
    console.log('Logging to file:', logEntry)
    // In real implementation, you would write to a log file or send to a logging service
  }
}

// Example 4: Analytics Strategy
const analyticsStrategy: IErrorHandlingStrategy = {
  name: 'analytics',
  execute: (error, options) => {
    const analyticsData = {
      event: 'error_occurred',
      properties: {
        error_type: error.constructor.name,
        error_message: error.message,
        severity: options.severity || 'error',
        user_id: 'user123', // Get from your auth system
        session_id: 'session456', // Get from your session management
        timestamp: Date.now()
      }
    }
    
    console.log('Sending to analytics:', analyticsData)
    // In real implementation, you would send to your analytics service
  }
}

// Example 5: Retry Strategy
const retryStrategy: IErrorHandlingStrategy = {
  name: 'retry',
  execute: async (error, options) => {
    const maxRetries = (options as any).maxRetries || 3
    const retryDelay = (options as any).retryDelay || 1000
    
    console.log(`Retry strategy: attempting operation up to ${maxRetries} times`)
    
    for (let attempt = 1; attempt <= maxRetries; attempt++) {
      try {
        // Simulate retry operation
        const result = await simulateOperation()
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

// Example 6: Slack Notification Strategy
const slackNotificationStrategy: IErrorHandlingStrategy = {
  name: 'slack-notification',
  execute: (error, options) => {
    const slackMessage = {
      channel: '#errors',
      text: `🚨 Error Alert`,
      attachments: [{
        color: options.severity === 'error' ? 'danger' : 'warning',
        fields: [
          {
            title: 'Error Message',
            value: error.message,
            short: false
          },
          {
            title: 'Severity',
            value: options.severity || 'error',
            short: true
          },
          {
            title: 'Timestamp',
            value: new Date().toISOString(),
            short: true
          }
        ]
      }]
    }
    
    console.log('Sending Slack notification:', slackMessage)
    // In real implementation, you would send to Slack webhook
  }
}

// Helper function for retry strategy
async function simulateOperation(): Promise<string> {
  // Simulate an operation that might fail
  const random = Math.random()
  if (random > 0.7) {
    return 'Operation successful'
  } else {
    throw new Error('Operation failed')
  }
}

// Function to register all example strategies
export function registerExampleStrategies(): void {
  errorHandler.addStrategy(simpleCustomStrategy)
  errorHandler.addStrategy(emailNotificationStrategy)
  errorHandler.addStrategy(fileLoggingStrategy)
  errorHandler.addStrategy(analyticsStrategy)
  errorHandler.addStrategy(retryStrategy)
  errorHandler.addStrategy(slackNotificationStrategy)
  
  console.log('All example strategies registered')
  console.log('Available strategies:', errorHandler.getAvailableStrategies())
}

// Example usage functions
export function demonstrateCustomCallback(): void {
  // Using the custom strategy with inline callback
  errorHandler.handleError(new Error('Test error with custom callback'), {
    strategy: 'custom',
    customCallback: (error, options) => {
      console.log('Inline custom callback executed:', {
        error: error.message,
        options: options
      })
      return 'Custom callback completed'
    }
  })
}

export function demonstrateStrategyUsage(): void {
  // Test each strategy
  const testError = new Error('This is a test error')
  
  // Simple custom strategy
  errorHandler.handleError(testError, {
    strategy: 'simple-custom',
    severity: 'error'
  })
  
  // Email notification strategy
  errorHandler.handleError(testError, {
    strategy: 'email-notification',
    severity: 'error',
    summary: 'Test Error'
  })
  
  // File logging strategy
  errorHandler.handleError(testError, {
    strategy: 'file-logging',
    severity: 'warn',
    group: 'test-group'
  })
  
  // Analytics strategy
  errorHandler.handleError(testError, {
    strategy: 'analytics',
    severity: 'info'
  })
  
  // Slack notification strategy
  errorHandler.handleError(testError, {
    strategy: 'slack-notification',
    severity: 'error'
  })
}

// Example of async strategy usage
export async function demonstrateAsyncStrategy(): Promise<void> {
  try {
    await errorHandler.handleError(new Error('Async test error'), {
      strategy: 'retry',
      maxRetries: 3,
      retryDelay: 500
    } as any)
  } catch (error) {
    console.log('Retry strategy failed:', (error as Error).message)
  }
}
