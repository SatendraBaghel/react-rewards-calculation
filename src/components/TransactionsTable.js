import PropTypes from "prop-types";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  TableSortLabel,
  Pagination,
  Box
} from "@mui/material";

import { tableCellStyle } from "../utils/tableStyles";
import { useTableSort } from "../hooks/useTableSort";
import { usePagination } from "../hooks/usePagination";

const ITEMS_PER_PAGE = 5;

const TransactionsTable = ({ transactions }) => {
  const safeData = Array.isArray(transactions) ? transactions : [];

  /**
   * Reusable sorting hook
   */
  const {
    sortedData,
    sortConfig,
    handleSort
  } = useTableSort(safeData, "date");

  /**
   * Reusable pagination hook
   */
  const {
    page,
    setPage,
    totalPages,
    paginatedData
  } = usePagination(sortedData, ITEMS_PER_PAGE);

  return (
    <Box mt={4}>
      <h3>Transactions</h3>

      <TableContainer
        component={Paper}
        sx={{ border: "1px solid #9e9e9e", boxShadow: "none" }}
      >
        <Table sx={{ borderCollapse: "collapse" }}>
          {/* TABLE HEADER */}
          <TableHead sx={{ backgroundColor: "#f5f5f5" }}>
            <TableRow>
              <TableCell sx={tableCellStyle}>
                Transaction ID
              </TableCell>

              {/* NAME SORT */}
              <TableCell sx={tableCellStyle}>
                <TableSortLabel
                  active={sortConfig.key === "customerName"}
                  direction={sortConfig.direction}
                  onClick={() => handleSort("customerName")}
                >
                  Customer Name
                </TableSortLabel>
              </TableCell>

              <TableCell sx={tableCellStyle}>
                Customer ID
              </TableCell>

              <TableCell sx={tableCellStyle}>
                Product
              </TableCell>

              {/* DATE SORT */}
              <TableCell sx={tableCellStyle}>
                <TableSortLabel
                  active={sortConfig.key === "date"}
                  direction={sortConfig.direction}
                  onClick={() => handleSort("date")}
                >
                  Purchase Date
                </TableSortLabel>
              </TableCell>

              {/* AMOUNT SORT */}
              <TableCell sx={tableCellStyle}>
                <TableSortLabel
                  active={sortConfig.key === "amount"}
                  direction={sortConfig.direction}
                  onClick={() => handleSort("amount")}
                >
                  Amount ($)
                </TableSortLabel>
              </TableCell>
            </TableRow>
          </TableHead>

          {/* TABLE BODY */}
          <TableBody>
            {paginatedData.map((tx) => (
              <TableRow key={tx.id} hover>
                <TableCell sx={tableCellStyle}>
                  {tx.id}
                </TableCell>
                <TableCell sx={tableCellStyle}>
                  {tx.customerName}
                </TableCell>
                <TableCell sx={tableCellStyle}>
                  {tx.customerId}
                </TableCell>
                <TableCell sx={tableCellStyle}>
                  {tx.product}
                </TableCell>
                <TableCell sx={tableCellStyle}>
                  {new Date(tx.date).toLocaleDateString()}
                </TableCell>
                <TableCell sx={tableCellStyle}>
                  {tx.amount.toFixed(2)}
                </TableCell>
              </TableRow>
            ))}

            {paginatedData.length === 0 && (
              <TableRow>
                <TableCell
                  colSpan={6}
                  align="center"
                  sx={tableCellStyle}
                >
                  No transactions found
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

TransactionsTable.propTypes = {
  transactions: PropTypes.array.isRequired
};

export default TransactionsTable;
