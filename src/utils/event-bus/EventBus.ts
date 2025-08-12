export type EventCallback = (...args: any[]) => void

class EventBus {
  private events: Map<string, EventCallback[]> = new Map()

  on(event: string, callback: EventCallback): void {
    if (!this.events.has(event)) {
      this.events.set(event, [])
    }
    this.events.get(event)!.push(callback)
  }

  off(event: string, callback: EventCallback): void {
    if (!this.events.has(event)) return
    
    const callbacks = this.events.get(event)!
    const index = callbacks.indexOf(callback)
    if (index > -1) {
      callbacks.splice(index, 1)
    }
  }

  emit(event: string, ...args: any[]): void {
    if (!this.events.has(event)) return
    
    const callbacks = this.events.get(event)!
    callbacks.forEach(callback => {
      try {
        callback(...args)
      } catch (error) {
        console.error(`Error in event callback for ${event}:`, error)
      }
    })
  }

  clear(): void {
    this.events.clear()
  }
}

// Create a singleton instance
const eventBus = new EventBus()

export function useEventBus(): EventBus {
  return eventBus
}

export { EventBus }
