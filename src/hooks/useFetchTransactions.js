import { useEffect, useState } from "react";
import { logger } from "../utils/logger";

export const useFetchTransactions = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    const fetchData = async () => {
      try {
        setLoading(true);
        const res = await fetch("/transactions.json", {
          signal: controller.signal
        });

        if (!res.ok) throw new Error("Failed to fetch data");

        const json = await res.json();
        setData(json);
        logger.info("Transactions loaded");
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message);
          logger.error(err.message);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchData();

    return () => controller.abort();
  }, []);

  return { data, loading, error };
};
