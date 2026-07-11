import React, { useEffect, useState } from 'react';
import * as Yup from 'yup';
import CrudPage from '../../components/common/CrudPage';
import { stateService, countryService } from '../../services/location.service';

export const StateList = () => {
  const [countries, setCountries] = useState([]);

  useEffect(() => {
    countryService.getCountries().then(res => {
      if (res.data && res.data.success) {
        setCountries(res.data.data.map(c => ({ value: c.id, label: c.countryName })));
      }
    }).catch(err => console.error("Failed to fetch countries", err));
  }, []);

  const fields = [
    {
      name: 'stateName',
      label: 'State Name',
      type: 'text',
      validation: Yup.string().required('State Name is required')
    },
    {
      name: 'countryId',
      label: 'Country',
      type: 'select',
      options: countries.length > 0 ? countries : [{ value: '', label: 'Loading...' }],
      validation: Yup.string().required('Country is required'),
      renderCell: (val, row) => row.countryName || val
    },
  ];

  return (
    <CrudPage
      title="State Management"
      entityName="State"
      initialData={[]}
      fields={fields}
      searchPlaceholder="Search states..."
      fetchData={stateService.getStates}
      onCreate={stateService.createState}
      onUpdate={stateService.updateState}
      onDelete={stateService.deleteState}
    />
  );
};

export default StateList;
