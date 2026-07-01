import { useEffect, useState } from 'react';
import api from '../services/api';
import type { ApiResponse } from '../types';

export function useApi<T>(url: string, dependencies: unknown[] = []) {
  const [data, setData] = useState<T | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    async function load() {
      setIsLoading(true);
      setError(null);

      try {
        const response = await api.get<ApiResponse<T>>(url);
        if (active) setData(response.data.data ?? null);
      } catch (requestError) {
        if (active) setError(requestError instanceof Error ? requestError.message : 'Request failed');
      } finally {
        if (active) setIsLoading(false);
      }
    }

    void load();

    return () => {
      active = false;
    };
  }, dependencies);

  return { data, isLoading, error, setData };
}