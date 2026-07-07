'use client';

import { useQuery } from '@tanstack/react-query';
import {
  useReactTable,
  getCoreRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  flexRender,
} from '@tanstack/react-table';
import { useState, useMemo } from 'react';
import styles from './ShipmentTable.module.css';

// Fetch function for shipment data
const fetchShipments = async () => {
  // Fetch from API endpoint
  const response = await fetch('/api/shipments');

  if (!response.ok) {
    throw new Error('Failed to fetch shipments');
  }

  const result = await response.json();
  return result.data;
};

export default function ShipmentTable() {
  const [sorting, setSorting] = useState([]);
  const [filtering, setFiltering] = useState('');

  // TanStack Query - Fetch data
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ['shipments'],
    queryFn: fetchShipments,
  });

  // Define columns
  const columns = useMemo(
    () => [
      {
        accessorKey: 'id',
        header: 'Shipment ID',
        cell: (info) => (
          <span className={styles.shipmentId}>{info.getValue()}</span>
        ),
      },
      {
        accessorKey: 'origin',
        header: 'Origin',
      },
      {
        accessorKey: 'destination',
        header: 'Destination',
      },
      {
        accessorKey: 'method',
        header: 'Shipping Method',
        cell: (info) => (
          <span
            className={`${styles.badge} ${
              info.getValue() === 'Air Freight'
                ? styles.badgeAir
                : styles.badgeSea
            }`}
          >
            {info.getValue()}
          </span>
        ),
      },
      {
        accessorKey: 'status',
        header: 'Status',
        cell: (info) => {
          const status = info.getValue();
          let statusClass = styles.statusDefault;

          if (status === 'Delivered') statusClass = styles.statusDelivered;
          else if (status === 'In Transit') statusClass = styles.statusTransit;
          else if (status === 'Processing') statusClass = styles.statusProcessing;
          else if (status === 'Customs Clearance')
            statusClass = styles.statusCustoms;

          return <span className={`${styles.status} ${statusClass}`}>{status}</span>;
        },
      },
      {
        accessorKey: 'weight',
        header: 'Weight',
      },
      {
        accessorKey: 'estimatedArrival',
        header: 'Est. Arrival',
        cell: (info) => {
          const date = new Date(info.getValue());
          return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
          });
        },
      },
    ],
    []
  );

  // TanStack Table instance
  const table = useReactTable({
    data: data ?? [],
    columns,
    state: {
      sorting,
      globalFilter: filtering,
    },
    onSortingChange: setSorting,
    onGlobalFilterChange: setFiltering,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    initialState: {
      pagination: {
        pageSize: 5,
      },
    },
  });

  if (isLoading) {
    return (
      <div className={styles.loadingContainer}>
        <div className={styles.spinner}></div>
        <p>Loading shipment data...</p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className={styles.errorContainer}>
        <p>Error loading shipments: {error.message}</p>
      </div>
    );
  }

  return (
    <div className={styles.tableContainer}>
      <div className={styles.tableHeader}>
        <h2>Shipment Tracking</h2>
        <input
          type="text"
          value={filtering}
          onChange={(e) => setFiltering(e.target.value)}
          placeholder="Search shipments..."
          className={styles.searchInput}
        />
      </div>

      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <th
                    key={header.id}
                    onClick={header.column.getToggleSortingHandler()}
                    className={styles.th}
                  >
                    <div className={styles.headerContent}>
                      {flexRender(
                        header.column.columnDef.header,
                        header.getContext()
                      )}
                      {header.column.getIsSorted() && (
                        <span className={styles.sortIcon}>
                          {header.column.getIsSorted() === 'asc' ? ' ↑' : ' ↓'}
                        </span>
                      )}
                    </div>
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody>
            {table.getRowModel().rows.map((row) => (
              <tr key={row.id} className={styles.tr}>
                {row.getVisibleCells().map((cell) => (
                  <td key={cell.id} className={styles.td}>
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className={styles.pagination}>
        <button
          onClick={() => table.setPageIndex(0)}
          disabled={!table.getCanPreviousPage()}
          className={styles.paginationBtn}
        >
          First
        </button>
        <button
          onClick={() => table.previousPage()}
          disabled={!table.getCanPreviousPage()}
          className={styles.paginationBtn}
        >
          Previous
        </button>
        <span className={styles.pageInfo}>
          Page {table.getState().pagination.pageIndex + 1} of{' '}
          {table.getPageCount()}
        </span>
        <button
          onClick={() => table.nextPage()}
          disabled={!table.getCanNextPage()}
          className={styles.paginationBtn}
        >
          Next
        </button>
        <button
          onClick={() => table.setPageIndex(table.getPageCount() - 1)}
          disabled={!table.getCanNextPage()}
          className={styles.paginationBtn}
        >
          Last
        </button>
      </div>
    </div>
  );
}
