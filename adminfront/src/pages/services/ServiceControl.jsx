import React, { useState, useEffect } from 'react';
import CrudPage from '../../components/common/CrudPage';
import Badge from '../../components/ui/Badge';
import * as Yup from 'yup';
import subServiceService from '../../services/subservice.service';
import serviceService from '../../services/service.service';

export const ServiceControl = () => {
  const [activeTab, setActiveTab] = useState('categories');
  const [parentServices, setParentServices] = useState([]);

  // Fetch parent services dynamically from C# backend database
  const loadParentServices = async () => {
    try {
      const res = await serviceService.getServices();
      if (res.data && res.data.success && res.data.data) {
        setParentServices(res.data.data);
      }
    } catch (e) {
      console.error("Failed to load parent services", e);
    }
  };

  useEffect(() => {
    loadParentServices();
  }, [activeTab]);

  const fetchCategories = async () => {
    return serviceService.getServices();
  };

  const handleCreateCategory = async (formData) => {
    const payload = {
      ...formData,
      isActive: formData.isActive === 'true' || formData.isActive === true
    };
    const res = await serviceService.createService(payload);
    loadParentServices();
    return res;
  };

  const handleUpdateCategory = async (id, formData) => {
    const payload = {
      ...formData,
      isActive: formData.isActive === 'true' || formData.isActive === true
    };
    const res = await serviceService.updateService(id, payload);
    loadParentServices();
    return res;
  };

  const handleDeleteCategory = async (id) => {
    const res = await serviceService.deleteService(id);
    loadParentServices();
    return res;
  };

  const handleFileUpload = async (file) => {
    try {
      const res = await serviceService.uploadImage(file);
      if (res.data && res.data.success && res.data.data) {
        return res.data.data;
      }
      throw new Error("Failed to upload image");
    } catch (e) {
      console.error("Upload image error", e);
      throw e;
    }
  };

  const fetchSubServices = async () => {
    return subServiceService.getSubServices();
  };

  const handleCreateSubService = async (formData) => {
    const payload = {
      ...formData,
      isActive: formData.isActive === 'true' || formData.isActive === true
    };
    return subServiceService.createSubService(payload);
  };

  const handleUpdateSubService = async (id, formData) => {
    const payload = {
      ...formData,
      isActive: formData.isActive === 'true' || formData.isActive === true
    };
    return subServiceService.updateSubService(id, payload);
  };

  const handleDeleteSubService = async (id) => {
    return subServiceService.deleteSubService(id);
  };

  const categoryFields = [
    {
      name: 'serviceName',
      label: 'Category Name',
      type: 'text',
      validation: Yup.string().required('Category Name is required')
    },
    {
      name: 'icon',
      label: 'Icon Code',
      type: 'text',
      validation: Yup.string()
    },
    {
      name: 'image',
      label: 'Upload Image',
      type: 'file',
      validation: Yup.string()
    },
    {
      name: 'description',
      label: 'Description',
      type: 'text',
      validation: Yup.string()
    },
    {
      name: 'isActive',
      label: 'Status',
      type: 'select',
      options: [
        { value: 'true', label: 'Active' },
        { value: 'false', label: 'Inactive' }
      ],
      validation: Yup.string().required('Status is required'),
      renderCell: (val) => {
        const isTrue = String(val) === 'true' || val === true;
        return <Badge variant={isTrue ? 'success' : 'danger'}>{isTrue ? 'Active' : 'Inactive'}</Badge>;
      }
    }
  ];

  const subServiceFields = [
    {
      name: 'serviceId',
      label: 'Service Category',
      type: 'select',
      options: parentServices.map(s => ({ value: String(s.id), label: s.serviceName })),
      validation: Yup.string().required('Service Category is required'),
      renderCell: (val, row) => {
        return row.parentServiceName || parentServices.find(s => String(s.id) === String(val))?.serviceName || `Category ${val}`;
      }
    },
    {
      name: 'serviceName',
      label: 'Sub-Service Name',
      type: 'text',
      validation: Yup.string().required('Sub-Service name is required')
    },
    {
      name: 'price',
      label: 'Price (Money Control)',
      type: 'text',
      validation: Yup.number().typeError('Price must be a number').required('Price is required'),
      renderCell: (val) => `₹${Number(val).toFixed(2)}`
    },
    {
      name: 'duration',
      label: 'Duration',
      type: 'text',
      validation: Yup.string().required('Duration is required')
    },
    {
      name: 'isActive',
      label: 'Status',
      type: 'select',
      options: [
        { value: 'true', label: 'Active' },
        { value: 'false', label: 'Inactive' }
      ],
      validation: Yup.string().required('Status is required'),
      renderCell: (val) => {
        const isTrue = String(val) === 'true' || val === true;
        return <Badge variant={isTrue ? 'success' : 'danger'}>{isTrue ? 'Active' : 'Inactive'}</Badge>;
      }
    }
  ];

  return (
    <div className="flex flex-col gap-6">
      {/* Top Header & Page Description */}
      <div>
        <h2 className="text-xl font-bold font-display text-text-main">Service Control</h2>
        <p className="text-xs text-muted-main">Configure master service categories, sub-services list, duration, and price points.</p>
      </div>

      {/* Tabs Menu */}
      <div className="flex gap-4 border-b border-border-main pb-px select-none">
        <button
          onClick={() => setActiveTab('categories')}
          className={`py-2.5 px-4 font-semibold text-sm border-b-2 transition-all cursor-pointer ${
            activeTab === 'categories'
              ? 'border-primary-main text-primary-main'
              : 'border-transparent text-muted-main hover:text-text-main'
          }`}
        >
          Service Categories
        </button>
        <button
          onClick={() => setActiveTab('subservices')}
          className={`py-2.5 px-4 font-semibold text-sm border-b-2 transition-all cursor-pointer ${
            activeTab === 'subservices'
              ? 'border-primary-main text-primary-main'
              : 'border-transparent text-muted-main hover:text-text-main'
          }`}
        >
          Sub-Services & Pricing
        </button>
      </div>

      {/* Tab Contents */}
      <div className="mt-2">
        {activeTab === 'categories' && (
          <CrudPage
            title="Service Categories Master"
            entityName="Service Category"
            initialData={[]}
            fields={categoryFields}
            searchPlaceholder="Search categories..."
            fetchData={fetchCategories}
            onCreate={handleCreateCategory}
            onUpdate={handleUpdateCategory}
            onDelete={handleDeleteCategory}
            onFileUpload={handleFileUpload}
          />
        )}

        {activeTab === 'subservices' && (
          <CrudPage
            title="Sub-Services & Money Control"
            entityName="Sub-Service"
            initialData={[]}
            fields={subServiceFields}
            searchPlaceholder="Search sub-services..."
            fetchData={fetchSubServices}
            onCreate={handleCreateSubService}
            onUpdate={handleUpdateSubService}
            onDelete={handleDeleteSubService}
          />
        )}
      </div>
    </div>
  );
};

export default ServiceControl;
