import React from 'react';
import { FiDownload, FiFileText, FiPrinter } from 'react-icons/fi';
import Dropdown from '../ui/Dropdown';
import { exportToCSV, exportToExcel, printData } from '../../utils/exportUtils';
import Button from '../ui/Button';

export const ExportActions = ({
  columns = [],
  currentPageData = [],
  filteredData = [],
  allData = [],
  title = 'ExportData',
  onExport, // Option for backend integrations: (format, scope) => void
}) => {

  const handleExport = (format, scope) => {
    // If a custom handler is defined (e.g. for backend exports), use that
    if (onExport) {
      onExport(format, scope);
      return;
    }

    // Resolve data subset based on scope
    const targetData = scope === 'page'
      ? currentPageData
      : scope === 'filtered'
        ? filteredData
        : allData;

    const safeTitle = String(title).replace(/\s+/g, '_');

    if (format === 'csv') {
      exportToCSV(columns, targetData, `${safeTitle}_${scope}`);
    } else if (format === 'excel') {
      exportToExcel(columns, targetData, `${safeTitle}_${scope}`);
    } else if (format === 'print') {
      printData(columns, targetData, title);
    }
  };

  const getDropdownItems = (format) => [
    { label: 'Current Page', onClick: () => handleExport(format, 'page') },
    { label: 'Filtered Records', onClick: () => handleExport(format, 'filtered') },
    { label: 'All Records', onClick: () => handleExport(format, 'all') },
  ];

  return (
    <div className="flex items-center gap-2 flex-wrap">
      <Dropdown
        trigger={
          <Button variant="outline" size="sm" className="flex items-center gap-1.5 cursor-pointer font-semibold py-1.5 px-3 hover:bg-emerald-50 dark:hover:bg-emerald-950/20 border-emerald-500/30 text-emerald-600 dark:text-emerald-400">
            <FiDownload className="h-4 w-4" /> Export Excel
          </Button>
        }
        items={getDropdownItems('excel')}
        align="right"
      />

      <Dropdown
        trigger={
          <Button variant="outline" size="sm" className="flex items-center gap-1.5 cursor-pointer font-semibold py-1.5 px-3 hover:bg-sky-50 dark:hover:bg-sky-950/20 border-sky-500/30 text-sky-600 dark:text-sky-400">
            <FiFileText className="h-4 w-4" /> Export CSV
          </Button>
        }
        items={getDropdownItems('csv')}
        align="right"
      />

      <Dropdown
        trigger={
          <Button variant="outline" size="sm" className="flex items-center gap-1.5 cursor-pointer font-semibold py-1.5 px-3 hover:bg-slate-50 dark:hover:bg-slate-900 border-slate-500/30 text-slate-600 dark:text-slate-400">
            <FiPrinter className="h-4 w-4" /> Print
          </Button>
        }
        items={getDropdownItems('print')}
        align="right"
      />
    </div>
  );
};

export default ExportActions;
