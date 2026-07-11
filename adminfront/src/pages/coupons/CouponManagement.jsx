import React from 'react';
import CrudPage from '../../components/common/CrudPage';
import { COUPON_SCHEMA } from '../../validations/schemas';
import { DUMMY_COUPONS } from '../../data/dummyData';

export const CouponManagement = () => {
  const fields = [
    { name: 'code', label: 'Promo Code', type: 'text', validation: COUPON_SCHEMA.code },
    { name: 'discount', label: 'Discount Amount (%)', type: 'text', placeholder: 'e.g. 20%', validation: COUPON_SCHEMA.discount },
    { name: 'maxDiscount', label: 'Max Discount Limit', type: 'text', placeholder: 'e.g. ₹15', validation: COUPON_SCHEMA.maxDiscount },
    { name: 'minOrder', label: 'Min Order Required', type: 'text', placeholder: 'e.g. ₹50', validation: COUPON_SCHEMA.minOrder },
    { name: 'expiryDate', label: 'Expiry Date', type: 'date', validation: COUPON_SCHEMA.expiryDate },
    {
      name: 'status',
      label: 'Status',
      type: 'select',
      options: [
        { value: 'Active', label: 'Active' },
        { value: 'Inactive', label: 'Inactive' },
      ],
      defaultValue: 'Active',
      validation: COUPON_SCHEMA.status,
    },
  ];

  return (
    <CrudPage
      title="Coupon Management"
      entityName="Coupon"
      initialData={DUMMY_COUPONS}
      fields={fields}
      searchPlaceholder="Search coupon codes..."
    />
  );
};

export default CouponManagement;
