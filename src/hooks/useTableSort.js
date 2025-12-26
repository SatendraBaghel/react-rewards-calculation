import { useState, useMemo } from "react";

export const useTableSort = (data, defaultKey) => {
  const [sortConfig, setSortConfig] = useState({
    key: defaultKey,
    direction: "asc"
  });

  const sortedData = useMemo(() => {
    const sorted = [...data];

    sorted.sort((a, b) => {
      const aVal = a[sortConfig.key];
      const bVal = b[sortConfig.key];

      if (aVal < bVal) return sortConfig.direction === "asc" ? -1 : 1;
      if (aVal > bVal) return sortConfig.direction === "asc" ? 1 : -1;
      return 0;
    });

    return sorted;
  }, [data, sortConfig]);

  const handleSort = (key) => {
    setSortConfig((prev) => ({
      key,
      direction:
        prev.key === key && prev.direction === "asc" ? "desc" : "asc"
    }));
  };

  return { sortedData, sortConfig, handleSort };
};
