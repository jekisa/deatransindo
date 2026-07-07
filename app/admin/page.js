'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  useReactTable,
  getCoreRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  flexRender,
} from '@tanstack/react-table';
import { useMemo } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import styles from './admin.module.css';

// Fetch shipments
const fetchShipments = async (page = 1, limit = 10, search = '', sortBy = '', sortOrder = '') => {
  let url = `/api/admin/shipments?page=${page}&limit=${limit}`;

  // When searching, get all results without pagination limit
  if (search) {
    url = `/api/admin/shipments?search=${encodeURIComponent(search)}&limit=10000`;
  }

  // When sorting, get all results without pagination limit
  if (sortBy && sortOrder) {
    url = `/api/admin/shipments?sortBy=${encodeURIComponent(sortBy)}&sortOrder=${sortOrder}&limit=10000`;
    // If also searching, include search parameter
    if (search) {
      url += `&search=${encodeURIComponent(search)}`;
    }
  }

  const res = await fetch(url);
  if (!res.ok) throw new Error('Failed to fetch shipments');
  return res.json();
};

// Fetch contact submissions
const fetchContactSubmissions = async (page = 1, limit = 10, search = '', sortBy = '', sortOrder = '') => {
  let url = `/api/admin/contact-submissions?page=${page}&limit=${limit}`;

  // When searching, get all results without pagination limit
  if (search) {
    url = `/api/admin/contact-submissions?search=${encodeURIComponent(search)}&limit=10000`;
  }

  // When sorting, get all results without pagination limit
  if (sortBy && sortOrder) {
    url = `/api/admin/contact-submissions?sortBy=${encodeURIComponent(sortBy)}&sortOrder=${sortOrder}&limit=10000`;
    // If also searching, include search parameter
    if (search) {
      url += `&search=${encodeURIComponent(search)}`;
    }
  }

  const res = await fetch(url);
  if (!res.ok) throw new Error('Failed to fetch contact submissions');
  return res.json();
};

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('shipments');
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [sorting, setSorting] = useState([]);
  const [filtering, setFiltering] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [formData, setFormData] = useState({});
  const [timeRemaining, setTimeRemaining] = useState(30);

  const queryClient = useQueryClient();
  const router = useRouter();
  const { isAuthenticated, isLoading, logout, getTimeRemaining } = useAuth();

  // Extract sort field and order from sorting state
  const sortField = sorting.length > 0 ? sorting[0].id : '';
  const sortOrder = sorting.length > 0 ? (sorting[0].desc ? 'desc' : 'asc') : '';

  // Query for shipments - MUST be called before any conditional returns
  const shipmentsQuery = useQuery({
    queryKey: ['shipments', page, pageSize, filtering, sortField, sortOrder],
    queryFn: () => fetchShipments(filtering || sortField ? 1 : page, pageSize, filtering, sortField, sortOrder),
    enabled: activeTab === 'shipments' && isAuthenticated,
  });

  // Query for contact submissions - MUST be called before any conditional returns
  const contactQuery = useQuery({
    queryKey: ['contact-submissions', page, pageSize, filtering, sortField, sortOrder],
    queryFn: () => fetchContactSubmissions(filtering || sortField ? 1 : page, pageSize, filtering, sortField, sortOrder),
    enabled: activeTab === 'contact' && isAuthenticated,
  });

  // Delete shipment mutation - MUST be called before any conditional returns
  const deleteShipmentMutation = useMutation({
    mutationFn: async (id) => {
      const res = await fetch(`/api/admin/shipments?id=${id}`, {
        method: 'DELETE',
      });
      if (!res.ok) throw new Error('Failed to delete');
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['shipments'] });
      alert('Shipment deleted successfully');
    },
  });

  // Delete contact submission mutation
  const deleteContactMutation = useMutation({
    mutationFn: async (id) => {
      const res = await fetch(`/api/admin/contact-submissions?id=${id}`, {
        method: 'DELETE',
      });
      if (!res.ok) throw new Error('Failed to delete');
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['contact-submissions'] });
      alert('Contact submission deleted successfully');
    },
  });

  // Create/Update shipment mutation
  const saveShipmentMutation = useMutation({
    mutationFn: async (data) => {
      const method = data._id ? 'PUT' : 'POST';
      let payload;

      if (data._id) {
        // For PUT: send id and exclude _id from the data
        const { _id, ...updateData } = data;
        payload = { id: _id, ...updateData };
      } else {
        // For POST: send all data as-is
        payload = data;
      }

      const res = await fetch('/api/admin/shipments', {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error('Failed to save');
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['shipments'] });
      setShowModal(false);
      setEditingItem(null);
      setFormData({});
      alert('Shipment saved successfully');
    },
  });

  // Update contact submission mutation
  const updateContactMutation = useMutation({
    mutationFn: async (data) => {
      const res = await fetch('/api/admin/contact-submissions', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error('Failed to update');
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['contact-submissions'] });
      setShowModal(false);
      setEditingItem(null);
      alert('Contact submission updated successfully');
    },
  });

  // Cleanup delivered shipments mutation
  const cleanupDeliveredMutation = useMutation({
    mutationFn: async () => {
      const res = await fetch('/api/admin/shipments/cleanup', {
        method: 'POST',
      });
      if (!res.ok) throw new Error('Failed to cleanup');
      return res.json();
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['shipments'] });
      alert(
        `Successfully cleaned up ${data.deletedCount} delivered shipment(s) older than 5 days`
      );
    },
    onError: (error) => {
      alert(`Cleanup failed: ${error.message}`);
    },
  });

  // Define columns for shipments table
  const shipmentColumns = useMemo(
    () => [
      {
        accessorKey: 'tracking_number',
        header: 'Tracking Number',
        cell: (info) => (
          <span className={styles.trackingNumber}>{info.getValue()}</span>
        ),
      },
      {
        accessorKey: 'service_type',
        header: 'Service Type',
      },
      {
        accessorKey: 'current_status',
        header: 'Status',
        cell: (info) => (
          <span className={`${styles.statusBadge} ${styles[info.getValue()]}`}>
            {info.getValue()}
          </span>
        ),
      },
      {
        accessorKey: 'customer_phone',
        header: 'Customer Phone',
      },
      {
        accessorKey: 'current_location',
        header: 'Current Location',
      },
      {
        accessorKey: 'estimated_arrival',
        header: 'Est. Arrival',
      },
      {
        accessorKey: 'actions',
        header: 'Actions',
        cell: (info) => (
          <div className={styles.actions}>
            <button
              onClick={() => handleEdit(info.row.original, 'shipment')}
              className={styles.editBtn}
            >
              Edit
            </button>
            <button
              onClick={() =>
                deleteShipmentMutation.mutate(info.row.original._id)
              }
              className={styles.deleteBtn}
            >
              Delete
            </button>
          </div>
        ),
      },
    ],
    []
  );

  // Define columns for contact submissions table
  const contactColumns = useMemo(
    () => [
      {
        accessorKey: 'name',
        header: 'Name',
      },
      {
        accessorKey: 'email',
        header: 'Email',
      },
      {
        accessorKey: 'phone',
        header: 'Phone',
      },
      {
        accessorKey: 'company',
        header: 'Company',
      },
      {
        accessorKey: 'service',
        header: 'Service',
      },
      {
        accessorKey: 'status',
        header: 'Status',
        cell: (info) => (
          <span
            className={`${styles.statusBadge} ${styles[info.getValue() || 'unread']}`}
          >
            {info.getValue() || 'unread'}
          </span>
        ),
      },
      {
        accessorKey: 'submitted_at',
        header: 'Submitted',
        cell: (info) => new Date(info.getValue()).toLocaleDateString(),
      },
      {
        accessorKey: 'actions',
        header: 'Actions',
        cell: (info) => (
          <div className={styles.actions}>
            <button
              onClick={() => handleViewContact(info.row.original)}
              className={styles.viewBtn}
            >
              View
            </button>
            <button
              onClick={() =>
                deleteContactMutation.mutate(info.row.original._id)
              }
              className={styles.deleteBtn}
            >
              Delete
            </button>
          </div>
        ),
      },
    ],
    []
  );

  // Shipments table
  const shipmentTable = useReactTable({
    data: shipmentsQuery.data?.data || [],
    columns: shipmentColumns,
    state: {
      sorting,
      globalFilter: filtering,
    },
    onSortingChange: setSorting,
    onGlobalFilterChange: setFiltering,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
  });

  // Contact submissions table
  const contactTable = useReactTable({
    data: contactQuery.data?.data || [],
    columns: contactColumns,
    state: {
      sorting,
      globalFilter: filtering,
    },
    onSortingChange: setSorting,
    onGlobalFilterChange: setFiltering,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
  });

  // Reset page to 1 when filtering changes
  useEffect(() => {
    setPage(1);
  }, [filtering]);

  // Check authentication and redirect if not authenticated
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push('/admin/login');
    }
  }, [isAuthenticated, isLoading, router]);

  // Update time remaining display
  useEffect(() => {
    if (!isAuthenticated) return;

    const interval = setInterval(() => {
      setTimeRemaining(getTimeRemaining());
    }, 30000); // Update every 30 seconds

    return () => clearInterval(interval);
  }, [isAuthenticated, getTimeRemaining]);

  const handleEdit = (item, type) => {
    setEditingItem({ ...item, type });
    setFormData(item);
    setShowModal(true);
  };

  const handleViewContact = (item) => {
    setEditingItem({ ...item, type: 'contact' });
    setFormData(item);
    setShowModal(true);

    // Mark as read if unread
    if (!item.status || item.status === 'unread') {
      updateContactMutation.mutate({
        id: item._id,
        status: 'read',
      });
    }
  };

  const handleSave = () => {
    if (editingItem?.type === 'shipment') {
      saveShipmentMutation.mutate(formData);
    } else if (editingItem?.type === 'contact') {
      updateContactMutation.mutate({
        id: formData._id,
        status: formData.status,
      });
    }
  };

  const handleCreate = () => {
    setEditingItem({ type: 'shipment' });
    setFormData({});
    setShowModal(true);
  };

  const handleCleanupDelivered = () => {
    if (
      confirm(
        'This will permanently delete all DELIVERED shipments older than 5 days. Continue?'
      )
    ) {
      cleanupDeliveredMutation.mutate();
    }
  };

  // Show loading state while checking auth
  if (isLoading) {
    return (
      <div className={styles.loadingContainer}>
        <div className={styles.spinner}></div>
        <p>Loading...</p>
      </div>
    );
  }

  // Don't render dashboard if not authenticated
  if (!isAuthenticated) {
    return null;
  }

  const currentQuery = activeTab === 'shipments' ? shipmentsQuery : contactQuery;
  const currentTable = activeTab === 'shipments' ? shipmentTable : contactTable;

  return (
    <div className={styles.adminContainer}>
      <div className={styles.header}>
        <div className={styles.headerContent}>
          <div>
            <h1>Admin Dashboard</h1>
            <p>Manage shipments and contact submissions</p>
          </div>
          <div className={styles.headerActions}>
            <div className={styles.sessionTimer}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/>
                <path d="M12 6v6l4 2"/>
              </svg>
              <span>Session: {timeRemaining} min</span>
            </div>
            <button onClick={logout} className={styles.logoutBtn}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
                <polyline points="16 17 21 12 16 7"/>
                <line x1="21" y1="12" x2="9" y2="12"/>
              </svg>
              Logout
            </button>
          </div>
        </div>
      </div>

      <div className={styles.tabs}>
        <button
          className={`${styles.tab} ${activeTab === 'shipments' ? styles.active : ''}`}
          onClick={() => {
            setActiveTab('shipments');
            setPage(1);
            setPageSize(10);
          }}
        >
          Shipments
        </button>
        <button
          className={`${styles.tab} ${activeTab === 'contact' ? styles.active : ''}`}
          onClick={() => {
            setActiveTab('contact');
            setPage(1);
            setPageSize(10);
          }}
        >
          Contact Submissions
        </button>
      </div>

      <div className={styles.toolbar}>
        <input
          type="text"
          placeholder={`Search ${activeTab}...`}
          value={filtering}
          onChange={(e) => setFiltering(e.target.value)}
          className={styles.searchInput}
        />
        {activeTab === 'shipments' && (
          <div className={styles.toolbarActions}>
            <button onClick={handleCreate} className={styles.createBtn}>
              + Create Shipment
            </button>
            <button
              onClick={handleCleanupDelivered}
              className={styles.cleanupBtn}
              disabled={cleanupDeliveredMutation.isPending}
              title="Delete delivered shipments older than 5 days"
            >
              {cleanupDeliveredMutation.isPending ? (
                'Cleaning...'
              ) : (
                <>
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
                    <path d="M10 11v6M14 11v6" />
                  </svg>
                  Cleanup Old Delivered
                </>
              )}
            </button>
          </div>
        )}
      </div>

      {currentQuery.isLoading && (
        <div className={styles.loading}>Loading...</div>
      )}

      {currentQuery.isError && (
        <div className={styles.error}>
          Error: {currentQuery.error.message}
        </div>
      )}

      {currentQuery.isSuccess && (
        <>
          <div className={styles.tableWrapper}>
            <table className={styles.table}>
              <thead>
                {currentTable.getHeaderGroups().map((headerGroup) => (
                  <tr key={headerGroup.id}>
                    {headerGroup.headers.map((header) => (
                      <th
                        key={header.id}
                        onClick={header.column.getToggleSortingHandler()}
                        className={styles.th}
                      >
                        {flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                        {header.column.getIsSorted() && (
                          <span>
                            {header.column.getIsSorted() === 'asc'
                              ? ' ↑'
                              : ' ↓'}
                          </span>
                        )}
                      </th>
                    ))}
                  </tr>
                ))}
              </thead>
              <tbody>
                {currentTable.getRowModel().rows.map((row) => (
                  <tr key={row.id} className={styles.tr}>
                    {row.getVisibleCells().map((cell) => (
                      <td key={cell.id} className={styles.td}>
                        {flexRender(
                          cell.column.columnDef.cell,
                          cell.getContext()
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className={styles.pagination}>
            <div className={styles.paginationControls}>
              <button
                onClick={() => setPage(1)}
                disabled={page === 1}
                className={styles.paginationBtn}
                title="First page"
              >
                First
              </button>
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                className={styles.paginationBtn}
                title="Previous page"
              >
                Previous
              </button>
              <span className={styles.pageInfo}>
                Page {page} of {currentQuery.data?.pagination?.totalPages || 1}
              </span>
              <button
                onClick={() => setPage((p) => p + 1)}
                disabled={
                  page >= (currentQuery.data?.pagination?.totalPages || 1)
                }
                className={styles.paginationBtn}
                title="Next page"
              >
                Next
              </button>
              <button
                onClick={() => setPage(currentQuery.data?.pagination?.totalPages || 1)}
                disabled={
                  page >= (currentQuery.data?.pagination?.totalPages || 1)
                }
                className={styles.paginationBtn}
                title="Last page"
              >
                Last
              </button>
            </div>
            <div className={styles.paginationOptions}>
              <label htmlFor="pageSize">Items per page:</label>
              <select
                id="pageSize"
                value={pageSize}
                onChange={(e) => {
                  setPageSize(Number(e.target.value));
                  setPage(1);
                }}
                className={styles.pageSizeSelect}
              >
                <option value={5}>5</option>
                <option value={10}>10</option>
                <option value={20}>20</option>
                <option value={50}>50</option>
                <option value={100}>100</option>
              </select>
              <span className={styles.totalInfo}>
                Total: {currentQuery.data?.pagination?.total || 0} items
              </span>
            </div>
          </div>
        </>
      )}

      {showModal && (
        <ShipmentModal
          item={editingItem}
          formData={formData}
          setFormData={setFormData}
          onSave={handleSave}
          onClose={() => {
            setShowModal(false);
            setEditingItem(null);
            setFormData({});
          }}
        />
      )}
    </div>
  );
}

// Modal component
function ShipmentModal({ item, formData, setFormData, onSave, onClose }) {
  const isShipment = item.type === 'shipment';
  const isContact = item.type === 'contact';

  return (
    <div className={styles.modal}>
      <div className={styles.modalContent}>
        <div className={styles.modalHeader}>
          <h2>
            {isShipment
              ? formData._id
                ? 'Edit Shipment'
                : 'Create Shipment'
              : 'Contact Submission'}
          </h2>
          <button onClick={onClose} className={styles.closeBtn}>
            ×
          </button>
        </div>

        <div className={styles.modalBody}>
          {isShipment && (
            <>
              <div className={styles.formGroup}>
                <label>Tracking Number *</label>
                <input
                  type="text"
                  value={formData.tracking_number || ''}
                  onChange={(e) =>
                    setFormData({ ...formData, tracking_number: e.target.value })
                  }
                  placeholder="SHIP001"
                />
              </div>

              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label>Service Type *</label>
                  <select
                    value={formData.service_type || ''}
                    onChange={(e) =>
                      setFormData({ ...formData, service_type: e.target.value })
                    }
                  >
                    <option value="">Select</option>
                    <option value="Sea Freight">Sea Freight</option>
                    <option value="Air Freight">Air Freight</option>
                    <option value="Land Freight">Land Freight</option>
                  </select>
                </div>

                <div className={styles.formGroup}>
                  <label>Customer Phone</label>
                  <input
                    type="text"
                    value={formData.customer_phone || ''}
                    onChange={(e) =>
                      setFormData({ ...formData, customer_phone: e.target.value })
                    }
                  />
                </div>
              </div>

              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label>Current Status *</label>
                  <select
                    value={formData.current_status || ''}
                    onChange={(e) =>
                      setFormData({ ...formData, current_status: e.target.value })
                    }
                  >
                    <option value="">Select</option>
                    <option value="LOADING_ORIGIN">Loading</option>
                    <option value="DEPARTED_ORIGIN">Departed</option>
                    <option value="IN_TRANSIT">In Transit</option>
                    <option value="ARRIVED_DESTINATION">Arrived</option>
                    <option value="CUSTOMS_CLEARANCE">Customs Clearance</option>
                    <option value="OUT_FOR_DELIVERY">Out for Delivery</option>
                    <option value="DELIVERED">Delivered</option>
                  </select>
                </div>

                <div className={styles.formGroup}>
                  <label>Current Location</label>
                  <input
                    type="text"
                    value={formData.current_location || ''}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        current_location: e.target.value,
                      })
                    }
                  />
                </div>
              </div>

              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label>Estimated Arrival *</label>
                  <input
                    type="date"
                    value={formData.estimated_arrival || ''}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        estimated_arrival: e.target.value,
                      })
                    }
                  />
                </div>

                <div className={styles.formGroup}>
                  <label>Actual Arrival</label>
                  <input
                    type="date"
                    value={formData.actual_arrival || ''}
                    onChange={(e) =>
                      setFormData({ ...formData, actual_arrival: e.target.value })
                    }
                  />
                </div>
              </div>

              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label>Departure Status</label>
                  <select
                    value={formData.departure_status || ''}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        departure_status: e.target.value,
                      })
                    }
                  >
                    <option value="">Select</option>
                    <option value="on_time">On Time</option>
                    <option value="delayed">Delayed</option>
                  </select>
                </div>

                <div className={styles.formGroup}>
                  <label>Delay Reason</label>
                  <input
                    type="text"
                    value={formData.delay_reason || ''}
                    onChange={(e) =>
                      setFormData({ ...formData, delay_reason: e.target.value })
                    }
                  />
                </div>
              </div>
            </>
          )}

          {isContact && (
            <>
              <div className={styles.viewField}>
                <label>Name:</label>
                <p>{formData.name}</p>
              </div>
              <div className={styles.viewField}>
                <label>Email:</label>
                <p>{formData.email}</p>
              </div>
              <div className={styles.viewField}>
                <label>Phone:</label>
                <p>{formData.phone}</p>
              </div>
              {formData.company && (
                <div className={styles.viewField}>
                  <label>Company:</label>
                  <p>{formData.company}</p>
                </div>
              )}
              {formData.service && (
                <div className={styles.viewField}>
                  <label>Interested Service:</label>
                  <p>{formData.service}</p>
                </div>
              )}
              <div className={styles.viewField}>
                <label>Message:</label>
                <p>{formData.message}</p>
              </div>
              <div className={styles.formGroup}>
                <label>Status</label>
                <select
                  value={formData.status || 'unread'}
                  onChange={(e) =>
                    setFormData({ ...formData, status: e.target.value })
                  }
                >
                  <option value="unread">Unread</option>
                  <option value="read">Read</option>
                  <option value="replied">Replied</option>
                </select>
              </div>
            </>
          )}
        </div>

        <div className={styles.modalFooter}>
          <button onClick={onClose} className={styles.cancelBtn}>
            Cancel
          </button>
          <button onClick={onSave} className={styles.saveBtn}>
            {isContact ? 'Update Status' : 'Save'}
          </button>
        </div>
      </div>
    </div>
  );
}
