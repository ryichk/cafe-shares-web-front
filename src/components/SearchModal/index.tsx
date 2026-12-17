import { useRef } from 'react';

import { SearchForm } from './SearchForm';

export const SearchModal: React.FC = () => {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  return (
    <>
      <button
        type='button'
        className='btn btn-sm gap-1.5 rounded-full border-dashed border-brand bg-surface text-brand-strong hover:bg-brand-soft'
        onClick={() => dialogRef.current?.showModal()}
      >
        詳細条件
      </button>
      <dialog ref={dialogRef} className='modal modal-bottom sm:modal-middle'>
        <SearchForm onClose={() => dialogRef.current?.close()} />
        <form method='dialog' className='modal-backdrop'>
          <button type='submit'>閉じる</button>
        </form>
      </dialog>
    </>
  );
};
