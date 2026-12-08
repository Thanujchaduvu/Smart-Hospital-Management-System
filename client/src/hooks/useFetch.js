import { useEffect, useState } from "react";
import api from "../services/api";

export default function useFetch(path, revision = 0) {
  const [result, setResult] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    api.get(path, { signal: controller.signal }).then(
      ({ data }) => setResult({ path, revision, rows: data.data, error: "" }),
      (error) => {
        if (!controller.signal.aborted) {
          setResult({ path, revision, rows: [], error: error.response?.data?.message || "Could not load this data." });
        }
      }
    );
    return () => controller.abort();
  }, [path, revision]);

  if (result?.path !== path || result?.revision !== revision) {
    return { rows: [], loading: true, error: "" };
  }
  return { ...result, loading: false };
}
