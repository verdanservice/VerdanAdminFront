import React, { useMemo, useState } from 'react';
import { AgGridReact } from 'ag-grid-react';
import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-quartz.css';
import Badge from '../ui/Badge';

export const DataTable = ({
  columns = [],
  data = [],
  searchPlaceholder = 'Search...',
  loading = false,
  title = '',
  description = '',
  actions = null,
}) => {
  const [gridApi, setGridApi] = useState(null);

  // Map TanStack/Custom Columns to ag-grid Columns
  const agColumnDefs = useMemo(() => {
    return columns.map(col => {
      const fieldId = col.accessorKey || col.id;
      const isActionCol = fieldId === 'actions';
      
      const colDef = {
        headerName: typeof col.header === 'string' ? col.header : (col.id || col.accessorKey),
        field: fieldId,
        sortable: !isActionCol,
        filter: !isActionCol ? 'agTextColumnFilter' : false,
        floatingFilter: !isActionCol,
        resizable: true,
        pinned: isActionCol ? 'left' : null,
        flex: isActionCol ? 0 : (col.flex || 1),
        minWidth: col.minWidth || 100,
        width: isActionCol ? 70 : (col.width || undefined),
        suppressMovable: isActionCol, // prevent dragging the actions column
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
        } : (params) => {
          if (fieldId === 'status') {
            const val = params.value;
            const valStr = String(val).toLowerCase();
            const variant = 
              valStr === 'active' || valStr === 'completed' || valStr === 'paid' ? 'success' : 
              valStr === 'pending' || valStr === 'ongoing' || valStr === 'accepted' ? 'warning' : 
              'danger';
            return <Badge variant={variant}>{val}</Badge>;
          }
          return params.value;
        },
      };

      return colDef;
    });
  }, [columns]);
  
  // Reorder so that 'actions' is first in the columns definition just in case pinned isn't enough
  const orderedColumnDefs = useMemo(() => {
    const actionCol = agColumnDefs.find(c => c.field === 'actions');
    const otherCols = agColumnDefs.filter(c => c.field !== 'actions');
    return actionCol ? [actionCol, ...otherCols] : otherCols;
  }, [agColumnDefs]);

  const defaultColDef = useMemo(() => ({
    resizable: true,
    sortable: true,
    filter: true,
    floatingFilter: true,
  }), []);

  const onGridReady = (params) => {
    setGridApi(params.api);
    if (loading) {
      params.api.showLoadingOverlay();
    }
  };

  React.useEffect(() => {
    if (gridApi) {
      if (loading) {
        gridApi.showLoadingOverlay();
      } else {
        gridApi.hideOverlay();
      }
    }
  }, [loading, gridApi]);

  const onFilterTextBoxChanged = (e) => {
    if (gridApi) {
      gridApi.setGridOption('quickFilterText', e.target.value);
    }
  };

  return (
    <div className="flex flex-col gap-4 text-left w-full">
      {(title || description || actions) && (
        <div className="flex justify-between items-center flex-wrap gap-4 border-b border-border-main pb-4 bg-bg-card/30 p-1 rounded-xl">
          <div>
            {title && <h2 className="text-xl font-bold font-display text-text-main">{title}</h2>}
            {description && <p className="text-xs text-muted-main mt-0.5">{description}</p>}
          </div>
          {actions && <div className="flex items-center gap-3">{actions}</div>}
        </div>
      )}

      {/* Basic Global Search - hooks into AG Grid Quick Filter */}
      <div className="w-full flex justify-between items-center">
        <input 
          type="text" 
          placeholder={searchPlaceholder} 
          onChange={onFilterTextBoxChanged} 
          className="max-w-xs border border-border-main rounded-md px-3 py-1.5 text-sm bg-bg-card text-text-main focus:outline-none focus:ring-1 focus:ring-primary-main"
        />
      </div>

      <div className="w-full ag-theme-quartz relative mt-2">
        <AgGridReact
          rowData={data}
          columnDefs={orderedColumnDefs}
          defaultColDef={defaultColDef}
          onGridReady={onGridReady}
          pagination={true}
          paginationPageSize={10}
          paginationPageSizeSelector={[10, 20, 50, 100]}
          animateRows={true}
          domLayout="autoHeight"
          rowHeight={48}
          overlayLoadingTemplate={
            '<div class="flex flex-col items-center gap-2 text-muted-main"><svg class="animate-spin h-6 w-6 text-primary-main" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg><span>Loading...</span></div>'
          }
          overlayNoRowsTemplate={
            '<span class="text-muted-main text-sm font-semibold">No records found.</span>'
          }
        />
      </div>
    </div>
  );
};

export default DataTable;
