import PropTypes from "prop-types";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Pagination,
  Box,
  TableSortLabel
} from "@mui/material";

import { tableCellStyle } from "../utils/tableStyles";
import { useTableSort } from "../hooks/useTableSort";
import { usePagination } from "../hooks/usePagination";

const ITEMS_PER_PAGE = 5;

const MonthlyRewardsTable = ({ data }) => {
  const safeData = Array.isArray(data) ? data : [];

  /**
   * 🔹 Enrich data ONCE (pure transformation)
   * Merge Month + Year and prepare sortable date
   */
  const enrichedData = safeData.map((row) => {
    const sortDate = new Date(
      `${row.month} 1, ${row.year}`
    ).getTime();

    return {
      ...row,
      monthYear: `${row.month} ${row.year}`,
      sortDate
    };
  });

  /**
   * Reusable sorting hook
   * Default sort → Month / Year
   */
  const {
    sortedData,
    sortConfig,
    handleSort
  } = useTableSort(enrichedData, "sortDate");

  /**
   *  Reusable pagination hook
   */
  const {
    page,
    setPage,
    totalPages,
    paginatedData
  } = usePagination(sortedData, ITEMS_PER_PAGE);

  return (
    <Box mt={4}>
      <h3>User Monthly Rewards</h3>

      <TableContainer
        component={Paper}
        sx={{ border: "1px solid #9e9e9e", boxShadow: "none" }}
      >
        <Table sx={{ borderCollapse: "collapse" }}>
          {/* TABLE HEADER */}
          <TableHead sx={{ backgroundColor: "#f5f5f5" }}>
            <TableRow>
              <TableCell sx={tableCellStyle}>
                Customer ID
              </TableCell>

              {/* NAME SORT */}
              <TableCell sx={tableCellStyle}>
                <TableSortLabel
                  active={sortConfig.key === "customerName"}
                  direction={sortConfig.direction}
                  onClick={() => handleSort("customerName")}
                >
                  Name
                </TableSortLabel>
              </TableCell>

              {/* MONTH / YEAR SORT */}
              <TableCell sx={tableCellStyle}>
                <TableSortLabel
                  active={sortConfig.key === "sortDate"}
                  direction={sortConfig.direction}
                  onClick={() => handleSort("sortDate")}
                >
                  Month / Year
                </TableSortLabel>
              </TableCell>

              {/* POINTS SORT */}
              <TableCell sx={tableCellStyle}>
                <TableSortLabel
                  active={sortConfig.key === "points"}
                  direction={sortConfig.direction}
                  onClick={() => handleSort("points")}
                >
                  Reward Points
                </TableSortLabel>
              </TableCell>
            </TableRow>
          </TableHead>

          {/* TABLE BODY */}
          <TableBody>
            {paginatedData.map((row, i) => (
              <TableRow key={i} hover>
                <TableCell sx={tableCellStyle}>
                  {row.customerId}
                </TableCell>
                <TableCell sx={tableCellStyle}>
                  {row.customerName}
                </TableCell>
                <TableCell sx={tableCellStyle}>
                  {row.monthYear}
                </TableCell>
                <TableCell sx={tableCellStyle}>
                  {row.points}
                </TableCell>
              </TableRow>
            ))}

            {paginatedData.length === 0 && (
              <TableRow>
                <TableCell
                  colSpan={4}
                  align="center"
                  sx={tableCellStyle}
                >
                  No data available
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* PAGINATION */}
      <Box display="flex" justifyContent="center" mt={2}>
        <Pagination
          count={totalPages}
          page={page}
          onChange={(e, value) => setPage(value)}
          color="primary"
        />
      </Box>
    </Box>
  );
};

MonthlyRewardsTable.propTypes = {
  data: PropTypes.array.isRequired
};

export default MonthlyRewardsTable;
