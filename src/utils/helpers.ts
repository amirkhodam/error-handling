export interface ConvertErrorOptions {
  inline?: boolean
  prefix?: string
  default?: string
}

export function ConvertError(
  error: any,
  options: ConvertErrorOptions = {}
): string {
  const { inline = false, prefix = '', default: defaultError = 'An error occurred' } = options

  let errorMessage = defaultError

  if (typeof error === 'string') {
    errorMessage = error
  } else if (error && typeof error === 'object') {
    // Try to extract message from common error object structures
    if (error.message) {
      errorMessage = error.message
    } else if (error.error) {
      errorMessage = error.error
    } else if (error.detail) {
      errorMessage = error.detail
    } else if (error.description) {
      errorMessage = error.description
    } else {
      // Try to stringify the object
      try {
        errorMessage = JSON.stringify(error)
      } catch {
        errorMessage = String(error)
      }
    }
  }

  // Add prefix if provided
  if (prefix) {
    errorMessage = `${prefix} ${errorMessage}`
  }

  // Handle inline mode (for translation keys)
  if (inline) {
    // Convert to a simple translation key format
    return errorMessage.toLowerCase().replace(/[^a-z0-9]/g, '_')
  }

  return errorMessage
}
