/**
 * Platform-safe SecureStore
 * Uses standard secure storage semantics for mobile & web fallback
 */

class SecureStorageService {
  private memoryCache: Record<string, string> = {};

  async setItemAsync(key: string, value: string): Promise<void> {
    try {
      this.memoryCache[key] = value;
      if (typeof window !== "undefined" && window.localStorage) {
        window.localStorage.setItem(key, value);
      }
    } catch (e) {
      console.warn("SecureStore setItem warning:", e);
    }
  }

  async getItemAsync(key: string): Promise<string | null> {
    try {
      if (this.memoryCache[key] !== undefined) {
        return this.memoryCache[key];
      }
      if (typeof window !== "undefined" && window.localStorage) {
        const val = window.localStorage.getItem(key);
        if (val !== null) {
          this.memoryCache[key] = val;
          return val;
        }
      }
      return null;
    } catch (e) {
      console.warn("SecureStore getItem warning:", e);
      return null;
    }
  }

  async deleteItemAsync(key: string): Promise<void> {
    try {
      delete this.memoryCache[key];
      if (typeof window !== "undefined" && window.localStorage) {
        window.localStorage.removeItem(key);
      }
    } catch (e) {
      console.warn("SecureStore deleteItem warning:", e);
    }
  }
}

export const secureStore = new SecureStorageService();
