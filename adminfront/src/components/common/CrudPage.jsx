import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import { FiPlus, FiEdit, FiTrash2, FiEye } from 'react-icons/fi';
import toast from 'react-hot-toast';
import DataTable from '../tables/DataTable';
import Modal from '../ui/Modal';
import Button from '../ui/Button';
import Input from '../ui/Input';
import Select from '../ui/Select';
import Badge from '../ui/Badge';

export const CrudPage = ({
  title,
  entityName,
  initialData = [],
  fields = [],
  searchPlaceholder = 'Search records...',
  extraColumns = [],
  renderDetails,
  showAddButton = true,
  enableEdit = true,
  enableDelete = true,
  fetchData,
  onCreate,
  onUpdate,
  onDelete,
  onFileUpload,
}) => {
  const localStorageKey = `verdan_crud_${entityName.toLowerCase().replace(/\s+/g, '_')}`;
  const [data, setData] = useState(() => {
    const saved = typeof window !== 'undefined' ? localStorage.getItem(localStorageKey) : null;
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) {
        const cleaned = parsed.filter(item => item && typeof item === 'object');
        if (cleaned.length !== parsed.length) {
          localStorage.setItem(localStorageKey, JSON.stringify(cleaned));
        }
        return cleaned;
      }
      return parsed;
    } else {
      if (typeof window !== 'undefined' && initialData && initialData.length > 0) {
        localStorage.setItem(localStorageKey, JSON.stringify(initialData));
      }
      return initialData;
    }
  });
  const [isOpen, setIsOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [detailRow, setDetailRow] = useState(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  React.useEffect(() => {
    if (fetchData) {
      const load = async () => {
        try {
          const response = await fetchData();
          if (response.data && response.data.success) {
            const list = response.data.data;
            setData(list);
            localStorage.setItem(localStorageKey, JSON.stringify(list));
          }
        } catch (err) {
          console.error(`Failed to fetch ${entityName} data dynamically`, err);
        }
      };
      load();
    }
  }, [fetchData, localStorageKey, entityName]);

  // Generate validation schema dynamically
  const schemaShape = {};
  fields.forEach((field) => {
    if (field.validation) {
      schemaShape[field.name] = field.validation;
    } else {
      schemaShape[field.name] = Yup.string(); // fallback
    }
  });
  const validationSchema = Yup.object().shape(schemaShape);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
    setValue,
    watch,
  } = useForm({
    resolver: yupResolver(validationSchema),
  });

  const handleOpenAdd = () => {
    setIsEditing(false);
    setEditingId(null);
    reset();
    fields.forEach((field) => {
      setValue(field.name, field.defaultValue !== undefined ? field.defaultValue : '');
    });
    setIsOpen(true);
  };

  const handleOpenEdit = (row) => {
    setIsEditing(true);
    setEditingId(row.id);
    reset();
    fields.forEach((field) => {
      setValue(field.name, row[field.name]);
    });
    setIsOpen(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this record?')) {
      try {
        if (onDelete) {
          await onDelete(id);
        }
        const updated = data.filter((item) => item.id !== id);
        setData(updated);
        localStorage.setItem(localStorageKey, JSON.stringify(updated));
        toast.success(`${entityName} deleted successfully!`);
      } catch (err) {
        toast.error(`Failed to delete ${entityName}!`);
      }
    }
  };

  const onSubmit = async (formData) => {
    let updated;
    try {
      if (isEditing) {
        if (onUpdate) {
          await onUpdate(editingId, formData);
        }
        updated = data.map((item) => (item.id === editingId ? { ...item, ...formData } : item));
        setData(updated);
        toast.success(`${entityName} updated successfully!`);
      } else {
        let newRecord = {
          id: Math.max(...data.map((d) => d.id), 0) + 1,
          ...formData,
        };
        if (onCreate) {
          const res = await onCreate(formData);
          if (res && res.data && res.data.success && res.data.data !== undefined && res.data.data !== null) {
            if (typeof res.data.data === 'object') {
              newRecord = res.data.data;
            } else {
              newRecord.id = res.data.data;
            }
          }
        }
        updated = [newRecord, ...data];
        setData(updated);
        toast.success(`${entityName} added successfully!`);
      }
      localStorage.setItem(localStorageKey, JSON.stringify(updated));
      setIsOpen(false);
    } catch (err) {
      toast.error(`Failed to save changes for ${entityName}!`);
    }
  };

  // Build standard columns based on fields
  const tableColumns = [
    ...fields.map((field) => ({
      header: field.label,
      accessorKey: field.name,
      cell: (info) => {
        const val = info.getValue();
        const row = info.row.original;
        if (field.renderCell) {
          return field.renderCell(val, row);
        }
        if (field.name === 'status') {
          const valStr = String(val).toLowerCase();
          const variant = 
            valStr === 'active' || valStr === 'completed' || valStr === 'paid' ? 'success' : 
            valStr === 'pending' || valStr === 'ongoing' || valStr === 'accepted' ? 'warning' : 
            'danger';
          return <Badge variant={variant}>{val}</Badge>;
        }
        if (renderDetails && field.name === 'name') {
          return (
            <button
              onClick={() => {
                setDetailRow(row);
                setIsDetailOpen(true);
              }}
              className="text-primary-main hover:underline font-semibold cursor-pointer text-left focus:outline-none"
            >
              {val}
            </button>
          );
        }
        return val;
      },
    })),
    ...extraColumns,
  ];

  if (renderDetails || enableEdit || enableDelete) {
    tableColumns.push({
      header: 'Actions',
      id: 'actions',
      cell: (info) => {
        const row = info.row.original;
        return (
          <div className="flex gap-1">
            {renderDetails && (
              <button
                onClick={() => {
                  setDetailRow(row);
                  setIsDetailOpen(true);
                }}
                className="p-1.5 text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-950/20 rounded-lg transition-colors cursor-pointer"
                title="View Details"
              >
                <FiEye className="h-4 w-4" />
              </button>
            )}
            {enableEdit && (
              <button
                onClick={() => handleOpenEdit(row)}
                className="p-1.5 text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-950/20 rounded-lg transition-colors cursor-pointer"
                title="Edit"
              >
                <FiEdit className="h-4 w-4" />
              </button>
            )}
            {enableDelete && (
              <button
                onClick={() => handleDelete(row.id)}
                className="p-1.5 text-red-600 hover:bg-red-50 dark:hover:bg-red-950/20 rounded-lg transition-colors cursor-pointer"
                title="Delete"
              >
                <FiTrash2 className="h-4 w-4" />
              </button>
            )}
          </div>
        );
      },
    });
  }

  const headerActionButton = showAddButton ? (
    <Button variant="primary" size="sm" onClick={handleOpenAdd} className="cursor-pointer">
      <FiPlus className="h-4 w-4 mr-1.5" />
      Add {entityName}
    </Button>
  ) : null;

  return (
    <div className="flex flex-col gap-6">
      <DataTable
        title={title}
        description={`Manage, add, and update ${entityName.toLowerCase()} entities.`}
        actions={headerActionButton}
        columns={tableColumns}
        data={data}
        searchPlaceholder={searchPlaceholder}
      />

      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} title={isEditing ? `Edit ${entityName}` : `Add New ${entityName}`}>
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
          {fields.map((field) => (
            <div key={field.name} className="w-full">
              {field.type === 'select' ? (
                <Select
                  label={field.label}
                  options={field.options}
                  error={errors[field.name]?.message}
                  {...register(field.name)}
                />
              ) : field.type === 'file' ? (
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-text-main">{field.label}</label>
                  <input
                    type="file"
                    accept="image/*"
                    className="w-full px-3 py-2 text-sm border rounded-md border-border-main bg-bg-surface text-text-main file:mr-4 file:py-1 file:px-3 file:rounded-md file:border-0 file:text-xs file:font-semibold file:bg-primary-main file:text-white hover:file:bg-primary-dark cursor-pointer"
                    onChange={async (e) => {
                      const file = e.target.files?.[0];
                      if (file && onFileUpload) {
                        try {
                          const uploadedPath = await onFileUpload(file);
                          setValue(field.name, uploadedPath);
                          toast.success('Image file uploaded successfully!');
                        } catch (err) {
                          toast.error('Image file upload failed.');
                        }
                      }
                    }}
                  />
                  <input type="hidden" {...register(field.name)} />
                  {errors[field.name]?.message && (
                    <span className="text-xs text-danger-main mt-0.5">{errors[field.name]?.message}</span>
                  )}
                  {watch(field.name) && (
                    <div className="mt-2 flex items-center gap-2">
                      <span className="text-xs text-muted-main">Preview:</span>
                      <img src={watch(field.name)} alt="Preview" className="h-10 w-10 object-contain border border-border-main rounded-md" />
                      <span className="text-xs text-text-main truncate max-w-[200px]">{watch(field.name)}</span>
                    </div>
                  )}
                </div>
              ) : (
                <Input
                  label={field.label}
                  type={field.type || 'text'}
                  placeholder={`Enter ${field.label.toLowerCase()}...`}
                  error={errors[field.name]?.message}
                  {...register(field.name)}
                />
              )}
            </div>
          ))}
          <div className="flex justify-end gap-3 mt-4">
            <Button variant="outline" type="button" onClick={() => setIsOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" type="submit">
              {isEditing ? 'Save Changes' : `Add ${entityName}`}
            </Button>
          </div>
        </form>
      </Modal>

      {renderDetails && (
        <Modal isOpen={isDetailOpen} onClose={() => setIsDetailOpen(false)} title={`${entityName} Details`} size="xl">
          {detailRow && renderDetails(detailRow)}
        </Modal>
      )}
    </div>
  );
};

export default CrudPage;
