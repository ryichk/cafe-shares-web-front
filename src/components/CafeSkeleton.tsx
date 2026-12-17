export const CafeSkeleton: React.FC = () => (
  <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3' aria-busy='true'>
    {Array.from({ length: 6 }).map((_, index) => (
      <div key={index} className='overflow-hidden rounded-card border border-line bg-surface'>
        <div className='skeleton h-44 w-full rounded-none' />
        <div className='space-y-2 p-4'>
          <div className='skeleton h-5 w-2/3' />
          <div className='skeleton h-4 w-full' />
          <div className='skeleton h-4 w-1/2' />
        </div>
      </div>
    ))}
  </div>
);
