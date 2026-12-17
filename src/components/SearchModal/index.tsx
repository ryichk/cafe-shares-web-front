import { useRef } from 'react';

import { SearchForm } from './SearchForm';

export const SearchModal: React.FC = () => {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  return (
    <>
      <button
        type='button'
        className='btn btn-sm rounded-full border-line bg-surface text-ink'
        onClick={() => dialogRef.current?.showModal()}
      >
        条件を絞る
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
