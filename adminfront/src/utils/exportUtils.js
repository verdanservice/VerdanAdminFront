// Utility helpers for exporting table data

export const exportToCSV = (columns, data, filename = 'export') => {
  const exportableCols = columns.filter(col => col.accessorKey && col.header && col.id !== 'actions');
  const headers = exportableCols.map(col => typeof col.header === 'string' ? col.header : col.accessorKey);
  
  const csvRows = [];
  // UTF-8 BOM to prevent Excel encoding issues
  csvRows.push('\uFEFF' + headers.map(h => `"${String(h).replace(/"/g, '""')}"`).join(','));
  
  data.forEach(row => {
    const values = exportableCols.map(col => {
      const val = row[col.accessorKey];
      const stringified = val !== undefined && val !== null ? String(val) : '';
      const escaped = stringified.replace(/"/g, '""');
      return `"${escaped}"`;
    });
    csvRows.push(values.join(','));
  });
  
  const csvContent = csvRows.join("\n");
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.setAttribute("href", url);
  link.setAttribute("download", `${filename}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

export const exportToExcel = (columns, data, filename = 'export') => {
  const exportableCols = columns.filter(col => col.accessorKey && col.header && col.id !== 'actions');
  const headers = exportableCols.map(col => typeof col.header === 'string' ? col.header : col.accessorKey);
  
  let tabRows = '\uFEFF' + headers.join('\t') + '\n';
  data.forEach(row => {
    const values = exportableCols.map(col => {
      const val = row[col.accessorKey];
      return val !== undefined && val !== null ? String(val) : '';
    });
    tabRows += values.join('\t') + '\n';
  });
  
  const blob = new Blob([tabRows], { type: 'application/vnd.ms-excel;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.setAttribute("href", url);
  link.setAttribute("download", `${filename}.xls`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

export const printData = (columns, data, title = 'Report Table') => {
  const exportableCols = columns.filter(col => col.accessorKey && col.header && col.id !== 'actions');
  const headers = exportableCols.map(col => typeof col.header === 'string' ? col.header : col.accessorKey);
  
  const printWindow = window.open('', '_blank');
  if (!printWindow) return;

  const tableHtml = `
    <html>
      <head>
        <title>${title}</title>
        <style>
          body { 
            font-family: system-ui, -apple-system, sans-serif; 
            padding: 40px; 
            color: #1e293b; 
          }
          .header {
            margin-bottom: 24px;
            border-bottom: 2px solid #e2e8f0;
            padding-bottom: 12px;
          }
          h2 { 
            margin: 0 0 8px 0; 
            font-size: 24px;
            color: #0f172a; 
          }
          p {
            margin: 0;
            font-size: 13px;
            color: #64748b;
          }
          table { 
            width: 100%; 
            border-collapse: collapse; 
            margin-top: 20px; 
          }
          th, td { 
            border: 1px solid #e2e8f0; 
            padding: 12px 14px; 
            text-align: left; 
            font-size: 13px; 
          }
          th { 
            background-color: #f8fafc; 
            font-weight: 600; 
            color: #475569; 
          }
          tr:nth-child(even) { 
            background-color: #f8fafc/50; 
          }
        </style>
      </head>
      <body>
        <div class="header">
          <h2>${title}</h2>
          <p>Generated on ${new Date().toLocaleDateString()} at ${new Date().toLocaleTimeString()}</p>
        </div>
        <table>
          <thead>
            <tr>
              ${headers.map(h => `<th>${h}</th>`).join('')}
            </tr>
          </thead>
          <tbody>
            ${data.map(row => `
              <tr>
                ${exportableCols.map(col => {
                  const val = row[col.accessorKey];
                  return `<td>${val !== undefined && val !== null ? String(val) : ''}</td>`;
                }).join('')}
              </tr>
            `).join('')}
          </tbody>
        </table>
        <script>
          window.onload = function() {
            window.print();
            window.close();
          }
        </script>
      </body>
    </html>
  `;
  
  printWindow.document.write(tableHtml);
  printWindow.document.close();
};
