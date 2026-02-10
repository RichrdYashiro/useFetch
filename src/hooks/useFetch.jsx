import { useEffect, useState } from "react";

export function useFetch(url) {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = () => {
    if (!url) return;
    setIsLoading(true);
    fetch(url)
      .then((response) => response.json())
      .then((data) => {
        setData(data);
        setIsLoading(false);
      })
      .catch((error) => {
        setError(error);
        setIsLoading(false);
      });
  };

  useEffect(() => {
    fetchData();
  }, [url]);

  const refetch = (newParams = {}) => {
    let requestUrl = url;

    if (newParams.params) {
      const params = new URLSearchParams(newParams.params);
      requestUrl = `${url.split("?")[0]}?${params.toString()}`;
    }

    setIsLoading(true);
    fetch(requestUrl)
      .then((response) => response.json())
      .then((data) => {
        setData(data);
        setIsLoading(false);
      })
      .catch((error) => {
        setError(error);
        setIsLoading(false);
      });
  };

  return { data, isLoading, error, refetch };
}
