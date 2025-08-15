import { calculateTrendPercentage, cn } from '~/lib/utils';

const StatCard = ({
  headerTitle,
  total,
  lastMonthCount,
  currentMonthCount,
}: StatsCard) => {
  const { trend, percentage } = calculateTrendPercentage(
    currentMonthCount,
    lastMonthCount
  );

  const isDecrement = trend === 'decrement';

  return (
    <article className='stats-card'>
      {/* Title */}
      <h3 className='text-base font-medium'>{headerTitle}</h3>
      <div className='content'>
        {/* Total Number */}
        <div className='flex flex-col gap-4'>
          <h2 className='text-4xl font-semibold'>{total}</h2>
        </div>

        {/* Percentage */}
        <div className=' flex items-center gap-2'>
          <figure className='flex items-center gap-1'>
            <img
              src={`/assets/icons/${isDecrement ? 'arrow-down-red.svg' : 'arrow-up-green.svg'}`}
              alt='arrow'
              className='size-5'
            />
            <figcaption
              className={cn(
                'text-sm font-medium',
                isDecrement ? 'text-red-500' : 'text-success-700'
              )}
            >
              {Math.round(percentage)}%
            </figcaption>
          </figure>
          <p className='text-sm font-medium text-gray-100 truncate'>
            vs lastMonth
          </p>
        </div>

        <img
          src={`/assets/icons/${isDecrement ? 'decrement.svg' : 'increment.svg'}`}
          alt='graph'
          // className='xl:w-32  md:h-32 xl:h-full'
          className='aspect-video'
        />
      </div>
    </article>
  );
};

export default StatCard;
