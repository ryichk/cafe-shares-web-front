import React from 'react';

import type { InputProps } from '../../../../interfaces';

export const FilteringInput: React.FC<InputProps> = ({
  label,
  name,
  placeholder,
  state,
  setState,
}) => {
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { target } = event;
    if (!(target instanceof HTMLInputElement)) return;

    setState(target.value);
  };

  return (
    <div className='flex flex-row justify-between items-center border-b border-line form-control'>
      <label htmlFor={name} className='text-base sm:text-lg font-semibold bg-surface text-ink'>
        {label}
      </label>
      <input
        type='text'
        placeholder={placeholder}
        id={name}
        className='p-1 text-xs sm:text-lg bg-surface text-ink'
        value={state}
        onChange={handleChange}
      />
    </div>
  );
};
