// Base service with caching, retry, and timeout
export interface ServiceConfig {
  timeout?: number
  retries?: number
  cacheTTL?: number
}

export interface CachedResponse<T> {
  data: T
  timestamp: number
  source: string
}

export class BaseService {
  private cache = new Map<string, CachedResponse<any>>()
  
  protected async fetch<T>(
    url: string,
    options: RequestInit & ServiceConfig = {}
  ): Promise<T> {
    const { timeout = 5000, retries = 2, cacheTTL = 300000, ...fetchOpts } = options
    const cacheKey = `${url}:${JSON.stringify(fetchOpts)}`
    
    // Check cache
    const cached = this.cache.get(cacheKey)
    if (cached && Date.now() - cached.timestamp < cacheTTL) {
      return cached.data as T
    }
    
    // Fetch with retry
    for (let i = 0; i <= retries; i++) {
      try {
        const controller = new AbortController()
        const timeoutId = setTimeout(() => controller.abort(), timeout)
        
        const response = await fetch(url, {
          ...fetchOpts,
          signal: controller.signal
        })
        
        clearTimeout(timeoutId)
        
        if (!response.ok) throw new Error(`HTTP ${response.status}`)
        
        const data = await response.json()
        
        // Cache result
        this.cache.set(cacheKey, {
          data,
          timestamp: Date.now(),
          source: url
        })
        
        return data as T
      } catch (error) {
        if (i === retries) throw error
        await new Promise(r => setTimeout(r, 1000 * (i + 1)))
      }
    }
    
    throw new Error('Max retries exceeded')
  }
  
  clearCache() {
    this.cache.clear()
  }
}
