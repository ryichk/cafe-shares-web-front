import React from 'react';

import type { AlertProps } from '../Alert';

export const ErrorAlert: React.FC<AlertProps> = ({ message }) => (
  <div className='fixed w-full alert bg-red-100 text-error shadow-md z-50'>
    <div className='flex-1'>

      <label>{message}</label>
    </div>
  </div>
);
