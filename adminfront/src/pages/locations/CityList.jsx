import React, { useEffect, useState } from 'react';
import * as Yup from 'yup';
import CrudPage from '../../components/common/CrudPage';
import { cityService, stateService } from '../../services/location.service';

export const CityList = () => {
  const [states, setStates] = useState([]);

  useEffect(() => {
    stateService.getStates().then(res => {
      if (res.data && res.data.success) {
        setStates(res.data.data.map(s => ({ value: s.id, label: s.stateName })));
      }
    }).catch(err => console.error("Failed to fetch states", err));
  }, []);

  const fields = [
    {
      name: 'cityName',
      label: 'City Name',
      type: 'text',
      validation: Yup.string().required('City Name is required')
    },
    {
      name: 'stateId',
      label: 'State',
      type: 'select',
      options: states.length > 0 ? states : [{ value: '', label: 'Loading...' }],
      validation: Yup.string().required('State is required'),
      renderCell: (val, row) => row.stateName || val
    },
  ];

  return (
    <CrudPage
      title="City Management"
      entityName="City"
      initialData={[]}
      fields={fields}
      searchPlaceholder="Search cities..."
      fetchData={cityService.getCities}
      onCreate={cityService.createCity}
      onUpdate={cityService.updateCity}
      onDelete={cityService.deleteCity}
    />
  );
};

export default CityList;
