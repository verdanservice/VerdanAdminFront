import React, { useEffect, useState } from 'react';
import * as Yup from 'yup';
import CrudPage from '../../components/common/CrudPage';
import { pincodeService, cityService } from '../../services/location.service';

export const PincodeList = () => {
  const [cities, setCities] = useState([]);

  useEffect(() => {
    cityService.getCities().then(res => {
      if (res.data && res.data.success) {
        setCities(res.data.data.map(c => ({ value: c.id, label: c.cityName })));
      }
    }).catch(err => console.error("Failed to fetch cities", err));
  }, []);

  const fields = [
    {
      name: 'pincodeNumber',
      label: 'Pincode Number',
      type: 'text',
      validation: Yup.string().required('Pincode is required')
    },
    {
      name: 'cityId',
      label: 'City',
      type: 'select',
      options: cities.length > 0 ? cities : [{ value: '', label: 'Loading...' }],
      validation: Yup.string().required('City is required'),
      renderCell: (val, row) => row.cityName || val
    },
  ];

  return (
    <CrudPage
      title="Pincode Management"
      entityName="Pincode"
      initialData={[]}
      fields={fields}
      searchPlaceholder="Search pincodes..."
      fetchData={pincodeService.getPincodes}
      onCreate={pincodeService.createPincode}
      onUpdate={pincodeService.updatePincode}
      onDelete={pincodeService.deletePincode}
    />
  );
};

export default PincodeList;
