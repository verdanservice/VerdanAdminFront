import React, { useState, useEffect, useMemo } from 'react';
import { AgGridReact } from 'ag-grid-react';
import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-quartz.css';
import { FiChevronLeft, FiChevronRight, FiChevronsLeft, FiChevronsRight } from 'react-icons/fi';
import Button from '../ui/Button';
import FilterToolbar from '../common/FilterToolbar';
import ExportActions from '../common/ExportActions';

export const DataTable = ({
  columns = [],
  data = [],
  searchPlaceholder = 'Search...',
  loading = false,
  title = '',
  description = '',
  actions = null,
  showFilters = true,
  showExport = true,
  exportable = true,
  filters: initialFilters = {},
}) => {
  const [gridApi, setGridApi] = useState(null);
  const [currentPage, setCurrentPage] = useState(0);
  const [pageSize, setPageSize] = useState(10);

  const [filterState, setFilterState] = useState({
    search: initialFilters.search || '',
    status: initialFilters.status || 'All',
    startDate: initialFilters.startDate || '',
    endDate: initialFilters.endDate || '',
    service: initialFilters.service || 'All',
    sortBy: initialFilters.sortBy || '',
  });

  // Extract filter options dynamically from data
  const extractedStatuses = useMemo(() => {
    const unique = new Set(data.map(item => item && typeof item === 'object' ? item.status : null).filter(Boolean));
    return Array.from(unique);
  }, [data]);

  const extractedServices = useMemo(() => {
    const hasService = data.some(item => item && typeof item === 'object' && 'service' in item);
    if (!hasService) return [];
    const unique = new Set(data.map(item => item && typeof item === 'object' ? item.service : null).filter(Boolean));
    return Array.from(unique);
  }, [data]);

  const extractedSortOptions = useMemo(() => {
    return columns
      .filter(col => col.accessorKey && col.header && typeof col.header === 'string' && col.id !== 'actions')
      .flatMap(col => [
        { value: `${col.accessorKey}-asc`, label: `${col.header} (A-Z)` },
        { value: `${col.accessorKey}-desc`, label: `${col.header} (Z-A)` },
      ]);
  }, [columns]);

  // Sync sorting from our custom Sort By filter with AG Grid
  useEffect(() => {
    if (gridApi && filterState.sortBy) {
      const parts = filterState.sortBy.split('-');
      const colId = parts.slice(0, -1).join('-');
      const direction = parts[parts.length - 1];
      gridApi.applyColumnState({
        state: [{ colId: colId, sort: direction }],
        defaultState: { sort: null }
      });
    } else if (gridApi) {
      gridApi.applyColumnState({
        defaultState: { sort: null }
      });
    }
  }, [filterState.sortBy, gridApi]);

  // Sync loading state with AG Grid API
  useEffect(() => {
    if (gridApi) {
      if (loading) {
        gridApi.showLoadingOverlay();
      } else {
        gridApi.hideOverlay();
      }
    }
  }, [loading, gridApi]);

  // Apply filters locally (preserving backend-readiness structure)
  const filteredData = useMemo(() => {
    if (!showFilters) return data;

    return data.filter(item => {
      // 1. Search text filter
      if (filterState.search) {
        const searchLower = filterState.search.toLowerCase();
        const match = Object.values(item).some(val => 
          String(val).toLowerCase().includes(searchLower)
        );
        if (!match) return false;
      }

      // 2. Status filter
      if (filterState.status && filterState.status !== 'All') {
        if (item.status !== filterState.status) return false;
      }

      // 3. Service filter
      if (filterState.service && filterState.service !== 'All') {
        if (item.service !== filterState.service) return false;
      }

      // 4. Date range filter
      if (filterState.startDate || filterState.endDate) {
        const dateVal = item.date || item.joinedDate || item.scheduledTime || item.expiryDate;
        if (dateVal) {
          const itemTime = new Date(dateVal).getTime();
          if (filterState.startDate) {
            const startTime = new Date(filterState.startDate).getTime();
            if (itemTime < startTime) return false;
          }
          if (filterState.endDate) {
            const endTime = new Date(filterState.endDate);
            endTime.setHours(23, 59, 59, 999);
            if (itemTime > endTime.getTime()) return false;
          }
        } else {
          return false;
        }
      }

      return true;
    });
  }, [data, filterState, showFilters]);

  // Derived state to avoid setState-in-effect issues
  const totalRowCount = filteredData.length;
  const totalPages = Math.ceil(totalRowCount / pageSize) || 1;
  const activePage = isNaN(currentPage) ? 0 : currentPage;

  const defaultColDef = useMemo(() => ({
    resizable: true,
    sortable: true,
  }), []);

  // Map TanStack Columns to AG Grid ColDefs
  const agColumnDefs = useMemo(() => {
    return columns.map(col => {
      const fieldId = col.accessorKey || col.id;
      const colDef = {
        headerName: typeof col.header === 'string' ? col.header : (col.id || col.accessorKey),
        field: fieldId,
        sortable: fieldId !== 'actions',
        filter: false, // We use our own Custom FilterToolbar
        resizable: true,
        flex: col.flex || 1,
        minWidth: col.minWidth || 100,
        // Adapter for cell renderer
        cellRenderer: col.cell ? (params) => {
          // React container to render custom elements safely
          const context = {
            row: {
              original: params.data,
              getValue: (key) => params.data?.[key],
            },
            getValue: () => params.value,
            column: {
              id: fieldId,
            }
          };

          return col.cell(context);
        } : undefined,
      };

      if (fieldId === 'actions') {
        colDef.sortable = false;
        colDef.resizable = false;
        colDef.flex = 0;
        colDef.width = col.width || 160;
        colDef.minWidth = col.width || 160;
      }

      return colDef;
    });
  }, [columns]);

  const onGridReady = (params) => {
    setGridApi(params.api);
  };

  const onPaginationChanged = () => {
    if (gridApi) {
      setCurrentPage(gridApi.paginationGetCurrentPage());
    }
  };

  return (
    <div className="flex flex-col gap-4 text-left w-full">
      {/* 1. Page Header */}
      {(title || description || actions) && (
        <div className="flex justify-between items-center flex-wrap gap-4 border-b border-border-main pb-4 bg-bg-card/30 p-1 rounded-xl">
          <div>
            {title && <h2 className="text-xl font-bold font-display text-text-main">{title}</h2>}
            {description && <p className="text-xs text-muted-main mt-0.5">{description}</p>}
          </div>
          {actions && <div className="flex items-center gap-3">{actions}</div>}
        </div>
      )}

      {/* 2. Combined Card Container (Export & Filters connected perfect) */}
      <div className="w-full bg-bg-card border border-border-main rounded-xl p-4 shadow-sm text-left flex flex-col gap-3">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div className="font-display font-bold text-sm text-text-main">
            Filters & Actions
          </div>
          
          {(showExport || exportable) && (
            <ExportActions
              columns={columns}
              currentPageData={
                gridApi 
                  ? filteredData.slice(currentPage * pageSize, (currentPage + 1) * pageSize)
                  : filteredData.slice(0, pageSize)
              }
              filteredData={filteredData}
              allData={data}
              title={title || 'ExportData'}
            />
          )}
        </div>

        {showFilters && <div className="border-t border-border-main/50 my-1" />}

        {showFilters && (
          <FilterToolbar
            services={extractedServices}
            statuses={extractedStatuses}
            sortOptions={extractedSortOptions}
            onFilterChange={setFilterState}
            initialFilters={initialFilters}
          />
        )}
      </div>

      {/* 3. AG Grid Wrapper */}
      <div className="flex flex-col gap-4 mt-2">
        <div className="w-full ag-theme-quartz relative">
          <AgGridReact
            rowData={filteredData}
            columnDefs={agColumnDefs}
            defaultColDef={defaultColDef}
            loading={loading}
            onGridReady={onGridReady}
            onPaginationChanged={onPaginationChanged}
            pagination={true}
            paginationPageSize={pageSize}
            suppressPaginationPanel={true}
            animateRows={true}
            domLayout="autoHeight"
            headerHeight={44}
            rowHeight={48}
            overlayLoadingTemplate={
              '<div class="flex flex-col items-center gap-2 text-muted-main"><svg class="animate-spin h-6 w-6 text-primary-main" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg><span>Loading...</span></div>'
            }
            overlayNoRowsTemplate={
              '<span class="text-muted-main text-sm font-semibold">No records found.</span>'
            }
          />
        </div>

        {/* 4. Custom Pagination Controls */}
        <div className="flex flex-col sm:flex-row gap-3 justify-between items-center px-1">
          <span className="text-xs text-muted-main font-semibold">
            Showing {totalRowCount === 0 ? 0 : activePage * pageSize + 1} to{' '}
            {Math.min((activePage + 1) * pageSize, totalRowCount)}{' '}
            of {totalRowCount} entries
          </span>
          <div className="flex items-center gap-2">
            <span className="text-xs text-muted-main mr-2 font-semibold font-sans">
              Rows per page:
              <select
                value={pageSize}
                onChange={(e) => {
                  const newSize = Number(e.target.value);
                  setPageSize(newSize);
                  if (gridApi) gridApi.paginationSetPageSize(newSize);
                }}
                className="ml-1.5 border border-border-main rounded bg-bg-card px-2 py-1 text-text-main text-xs focus:ring-1 focus:ring-primary-main outline-none cursor-pointer font-bold"
              >
                {[5, 10, 20, 50].map((size) => (
                  <option key={size} value={size}>
                    {size}
                  </option>
                ))}
              </select>
            </span>
            <div className="flex items-center gap-1">
              <Button
                variant="outline"
                size="sm"
                onClick={() => gridApi && gridApi.paginationGoToFirstPage()}
                disabled={activePage === 0}
                className="p-1.5 min-w-[32px] cursor-pointer"
              >
                <FiChevronsLeft className="h-3.5 w-3.5" />
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => gridApi && gridApi.paginationGoToPreviousPage()}
                disabled={activePage === 0}
                className="p-1.5 min-w-[32px] cursor-pointer"
              >
                <FiChevronLeft className="h-3.5 w-3.5" />
              </Button>
              <span className="text-xs font-semibold px-2 text-text-main select-none">
                Page {activePage + 1} of {totalPages}
              </span>
              <Button
                variant="outline"
                size="sm"
                onClick={() => gridApi && gridApi.paginationGoToNextPage()}
                disabled={activePage >= totalPages - 1}
                className="p-1.5 min-w-[32px] cursor-pointer"
              >
                <FiChevronRight className="h-3.5 w-3.5" />
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => gridApi && gridApi.paginationGoToLastPage()}
                disabled={activePage >= totalPages - 1}
                className="p-1.5 min-w-[32px] cursor-pointer"
              >
                <FiChevronsRight className="h-3.5 w-3.5" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DataTable;
