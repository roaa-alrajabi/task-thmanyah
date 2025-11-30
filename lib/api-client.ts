// Client-side API utility with interceptors
// This wraps fetch to provide interceptor-like functionality

type RequestInterceptor = (config: RequestInit) => RequestInit | Promise<RequestInit>;
type ResponseInterceptor = (response: Response) => Response | Promise<Response>;
type ErrorInterceptor = (error: Error) => Promise<never>;

class ApiClient {
  private requestInterceptors: RequestInterceptor[] = [];
  private responseInterceptors: ResponseInterceptor[] = [];
  private errorInterceptors: ErrorInterceptor[] = [];

  // Add request interceptor
  addRequestInterceptor(interceptor: RequestInterceptor) {
    this.requestInterceptors.push(interceptor);
  }

  // Add response interceptor
  addResponseInterceptor(interceptor: ResponseInterceptor) {
    this.responseInterceptors.push(interceptor);
  }

  // Add error interceptor
  addErrorInterceptor(interceptor: ErrorInterceptor) {
    this.errorInterceptors.push(interceptor);
  }

  // Apply request interceptors
  private async applyRequestInterceptors(config: RequestInit): Promise<RequestInit> {
    let finalConfig = config;
    for (const interceptor of this.requestInterceptors) {
      finalConfig = await interceptor(finalConfig);
    }
    return finalConfig;
  }

  // Apply response interceptors
  private async applyResponseInterceptors(response: Response): Promise<Response> {
    let finalResponse = response;
    for (const interceptor of this.responseInterceptors) {
      finalResponse = await interceptor(finalResponse);
    }
    return finalResponse;
  }

  // Apply error interceptors
  private async applyErrorInterceptors(error: Error): Promise<never> {
    for (const interceptor of this.errorInterceptors) {
      await interceptor(error);
    }
    throw error;
  }

  // Main fetch method with interceptors
  async fetch(url: string, config: RequestInit = {}): Promise<Response> {
    try {
      // Apply request interceptors
      const finalConfig = await this.applyRequestInterceptors({
        ...config,
        headers: {
          'Content-Type': 'application/json',
          ...config.headers,
        },
      });

      // Log request in development
      if (process.env.NODE_ENV === 'development') {
        console.log(`[API Request] ${finalConfig.method || 'GET'} ${url}`);
      }

      // Make the request
      let response = await fetch(url, finalConfig);

      // Apply response interceptors
      response = await this.applyResponseInterceptors(response);

      // Log response in development
      if (process.env.NODE_ENV === 'development') {
        console.log(`[API Response] ${response.status} ${url}`);
      }

      // Handle error responses
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        const error = new Error(errorData.message || `HTTP error! status: ${response.status}`);
        (error as any).status = response.status;
        (error as any).data = errorData;
        throw error;
      }

      return response;
    } catch (error) {
      // Apply error interceptors
      if (error instanceof Error) {
        return this.applyErrorInterceptors(error);
      }
      throw error;
    }
  }

  // Convenience methods
  async get(url: string, config?: RequestInit): Promise<Response> {
    return this.fetch(url, { ...config, method: 'GET' });
  }

  async post(url: string, data?: any, config?: RequestInit): Promise<Response> {
    return this.fetch(url, {
      ...config,
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async put(url: string, data?: any, config?: RequestInit): Promise<Response> {
    return this.fetch(url, {
      ...config,
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async delete(url: string, config?: RequestInit): Promise<Response> {
    return this.fetch(url, { ...config, method: 'DELETE' });
  }
}

// Create singleton instance
const apiClient = new ApiClient();

// Setup default interceptors
apiClient.addRequestInterceptor((config) => {
  // Add auth token if available
  // const token = localStorage.getItem('token');
  // if (token) {
  //   config.headers = {
  //     ...config.headers,
  //     Authorization: `Bearer ${token}`,
  //   };
  // }
  return config;
});

apiClient.addErrorInterceptor(async (error: any) => {
  // Handle common errors
  if (error.status === 401) {
    // Unauthorized - could redirect to login
    console.error('Unauthorized access');
  } else if (error.status === 403) {
    console.error('Access forbidden');
  } else if (error.status === 500) {
    console.error('Internal server error');
  }
  return Promise.reject(error);
});

export default apiClient;

