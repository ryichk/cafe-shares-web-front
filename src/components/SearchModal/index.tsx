import { useRef } from 'react';

import { SearchConditionSettingToggle } from './SearchConditionSettingToggle';
import { SearchForm } from './SearchForm';

export const SearchModal: React.FC = () => {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  return (
    <>
      <button
        type='button'
        className='w-full sm:w-auto'
        onClick={() => dialogRef.current?.showModal()}
      >
        <SearchConditionSettingToggle />
      </button>
      <dialog ref={dialogRef} className='modal'>
        <SearchForm onClose={() => dialogRef.current?.close()} />
        <form method='dialog' className='modal-backdrop'>
          <button type='submit'>閉じる</button>
        </form>
      </dialog>
    </>
  );
};
