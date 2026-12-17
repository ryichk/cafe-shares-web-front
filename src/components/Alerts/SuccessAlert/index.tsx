import React from 'react';

import { InfoIcon } from '../../../icons';
import type { AlertProps } from '../Alert';

export const SuccessAlert: React.FC<AlertProps> = ({ message }) => (
  <div className='fixed w-full alert bg-green-100 text-success shadow-md z-50'>
    <div className='flex-1'>
      <InfoIcon />
      <label>{message}</label>
    </div>
  </div>
);
