import { useState, useCallback } from 'react';

/**
 * useApi — Generic hook for API calls with loading/error/data state
 *
 * Usage:
 *   const { data, loading, error, execute } = useApi(orderAPI.getAll);
 *   useEffect(() => { execute(); }, []);
 */
const useApi = (apiFunc) => {
  const [data,    setData]    = useState(null);
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState(null);

  const execute = useCallback(async (...args) => {
    setLoading(true);
    setError(null);
    try {
      const res = await apiFunc(...args);
      setData(res.data.data);
      return { success: true, data: res.data.data };
    } catch (err) {
      const msg = err.response?.data?.message || err.message || 'Something went wrong';
      setError(msg);
      return { success: false, error: msg };
    } finally {
      setLoading(false);
    }
  }, [apiFunc]);

  const reset = () => { setData(null); setError(null); setLoading(false); };

  return { data, loading, error, execute, reset };
};

export default useApi;
