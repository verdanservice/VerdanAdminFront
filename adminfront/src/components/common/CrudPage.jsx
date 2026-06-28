import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import { FiPlus, FiEdit, FiTrash2 } from 'react-icons/fi';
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
}) => {
  const [data, setData] = useState(initialData);
  const [isOpen, setIsOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState(null);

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

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this record?')) {
      setData((prev) => prev.filter((item) => item.id !== id));
      toast.success(`${entityName} deleted successfully!`);
    }
  };

  const onSubmit = (formData) => {
    if (isEditing) {
      setData((prev) =>
        prev.map((item) => (item.id === editingId ? { ...item, ...formData } : item))
      );
      toast.success(`${entityName} updated successfully!`);
    } else {
      const newRecord = {
        id: Math.max(...data.map((d) => d.id), 0) + 1,
        ...formData,
      };
      setData((prev) => [newRecord, ...prev]);
      toast.success(`${entityName} added successfully!`);
    }
    setIsOpen(false);
  };

  // Build standard columns based on fields
  const tableColumns = [
    ...fields.map((field) => ({
      header: field.label,
      accessorKey: field.name,
      cell: (info) => {
        const val = info.getValue();
        if (field.name === 'status') {
          const valStr = String(val).toLowerCase();
          const variant = 
            valStr === 'active' || valStr === 'completed' || valStr === 'paid' ? 'success' : 
            valStr === 'pending' || valStr === 'ongoing' || valStr === 'accepted' ? 'warning' : 
            'danger';
          return <Badge variant={variant}>{val}</Badge>;
        }
        return val;
      },
    })),
    ...extraColumns,
    {
      header: 'Actions',
      id: 'actions',
      cell: (info) => {
        const row = info.row.original;
        return (
          <div className="flex gap-1">
            <button
              onClick={() => handleOpenEdit(row)}
              className="p-1.5 text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-950/20 rounded-lg transition-colors cursor-pointer"
              title="Edit"
            >
              <FiEdit className="h-4 w-4" />
            </button>
            <button
              onClick={() => handleDelete(row.id)}
              className="p-1.5 text-red-600 hover:bg-red-50 dark:hover:bg-red-950/20 rounded-lg transition-colors cursor-pointer"
              title="Delete"
            >
              <FiTrash2 className="h-4 w-4" />
            </button>
          </div>
        );
      },
    },
  ];

  const headerActionButton = (
    <Button variant="primary" size="sm" onClick={handleOpenAdd} className="cursor-pointer">
      <FiPlus className="h-4 w-4 mr-1.5" />
      Add {entityName}
    </Button>
  );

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
    </div>
  );
};

export default CrudPage;
