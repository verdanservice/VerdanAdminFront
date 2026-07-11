import React from 'react';
import * as Yup from 'yup';
import CrudPage from '../../components/common/CrudPage';
import { countryService } from '../../services/location.service';

export const CountryList = () => {
  const fields = [
    { 
      name: 'countryName', 
      label: 'Country Name', 
      type: 'text', 
      validation: Yup.string().required('Country Name is required') 
    },
    { 
      name: 'countryCode', 
      label: 'Country Code', 
      type: 'text', 
      validation: Yup.string().required('Country Code is required') 
    },
  ];

  return (
    <CrudPage
      title="Country Management"
      entityName="Country"
      initialData={[]}
      fields={fields}
      searchPlaceholder="Search countries..."
      fetchData={countryService.getCountries}
      onCreate={countryService.createCountry}
      onUpdate={countryService.updateCountry}
      onDelete={countryService.deleteCountry}
    />
  );
};

export default CountryList;
