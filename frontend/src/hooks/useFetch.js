import { useState, useEffect, useCallback } from 'react';
import api from '../api/axios';

/**
 * Custom hook for fetching data from the API
 * Provides loading, error, and data states
 * 
 * @param {string} endpoint - API endpoint to fetch from
 * @param {object} options - Configuration options
 * @param {boolean} options.autoFetch - Whether to fetch immediately (default: true)
 * @param {object} options.params - Query parameters
 * @param {string} options.token - Auth token for protected routes
 * @returns {object} { data, loading, error, refetch, setData }
 */
const useFetch = (endpoint, options = {}) => {
  const { autoFetch = true, params = {}, token = null } = options;

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(autoFetch);
  const [error, setError] = useState(null);

  /**
   * Fetch data from API
   * @param {object} queryParams - Optional query parameters to override defaults
   */
  const fetchData = useCallback(async (queryParams = params) => {
    try {
      setLoading(true);
      setError(null);

      // Build headers
      const headers = {
        'Content-Type': 'application/json',
      };
      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }

      // Build query string
      const queryString = Object.entries(queryParams)
        .filter(([_, value]) => value !== undefined && value !== null && value !== '')
        .map(([key, value]) => `${key}=${encodeURIComponent(value)}`)
        .join('&');

      const url = `${endpoint}${queryString ? `?${queryString}` : ''}`;

      const response = await api.get(url, { headers });
      
      setData(response.data);
      setError(null);
    } catch (err) {
      const errorMessage = err.response?.data?.message || 'An error occurred while fetching data';
      setError(errorMessage);
      setData(null);
    } finally {
      setLoading(false);
    }
  }, [endpoint, token, JSON.stringify(params)]);

  // Fetch on mount if autoFetch is true
  useEffect(() => {
    if (autoFetch) {
      fetchData();
    } else {
      setLoading(false);
    }
  }, [autoFetch, fetchData]);

  /**
   * Refetch data with optional new params
   */
  const refetch = (newParams) => {
    fetchData(newParams || params);
  };

  return { data, loading, error, refetch, setData };
};

/**
 * Custom hook for mutations (POST, PUT, DELETE)
 * 
 * @returns {object} { execute, loading, error, response }
 */
export const useMutation = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [response, setResponse] = useState(null);

  /**
   * Execute a mutation request
   * @param {string} method - HTTP method (post, put, delete)
   * @param {string} endpoint - API endpoint
   * @param {object} body - Request body (for post/put)
   * @param {string} token - Auth token
   * @returns {object} - Response data
   */
  const execute = async (method, endpoint, body = {}, token = null) => {
    try {
      setLoading(true);
      setError(null);

      const headers = {
        'Content-Type': 'application/json',
      };
      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }

      let response;
      const url = endpoint;

      switch (method.toLowerCase()) {
        case 'post':
          response = await api.post(url, body, { headers });
          break;
        case 'put':
          response = await api.put(url, body, { headers });
          break;
        case 'delete':
          response = await api.delete(url, { headers });
          break;
        default:
          throw new Error('Invalid HTTP method');
      }

      setResponse(response.data);
      return { success: true, data: response.data };
    } catch (err) {
      const errorMessage = err.response?.data?.message || 'An error occurred';
      setError(errorMessage);
      return { success: false, message: errorMessage };
    } finally {
      setLoading(false);
    }
  };

  return { execute, loading, error, response };
};

export default useFetch;
