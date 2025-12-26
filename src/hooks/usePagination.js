import { useMemo, useState } from "react";

export const usePagination = (data, itemsPerPage = 5) => {
  const [page, setPage] = useState(1);

  const totalPages = Math.ceil(data.length / itemsPerPage);

  const paginatedData = useMemo(() => {
    const start = (page - 1) * itemsPerPage;
    return data.slice(start, start + itemsPerPage);
  }, [data, page, itemsPerPage]);

  return { page, setPage, totalPages, paginatedData };
};
