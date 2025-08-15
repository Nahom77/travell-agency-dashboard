import { Header } from 'components';
import StatCard from 'components/StatCard';
import TripCard from 'components/TripCard';

const Dashboard = () => {
  const user = { name: 'Adrian' };
  const dashboardStats = {
    totalUsers: 12450,
    usersJoined: { currentMonth: 218, lastMonth: 176 },
    totalTrips: 3201,
    tripsCreated: { createdMonth: 150, lastMonth: 250 },
    userRole: { total: 62, currentMonth: 25, lastMonth: 15 },
  };

  const { totalUsers, usersJoined, totalTrips, tripsCreated, userRole } =
    dashboardStats;

  return (
    <main className='dashboard wrapper'>
      {/* Header */}
      <Header
        title={`Welcome ${user?.name ?? 'Guest'}`}
        description='Track activity, trends and popular destinations in real time.'
      />

      {/* Stat card */}
      <section className='flex flex-col gap-6'>
        <div className='grid grid-cols-1 md:grid-cols-3 gap-6 w-full'>
          <StatCard
            headerTitle='Total Users'
            total={totalUsers}
            currentMonthCount={usersJoined.currentMonth}
            lastMonthCount={usersJoined.lastMonth}
          />
          <StatCard
            headerTitle='Total Trips'
            total={totalTrips}
            currentMonthCount={tripsCreated.createdMonth}
            lastMonthCount={tripsCreated.lastMonth}
          />
          <StatCard
            headerTitle='Active Users'
            total={userRole.total}
            currentMonthCount={userRole.currentMonth}
            lastMonthCount={userRole.lastMonth}
          />
        </div>
      </section>

      {/* Trip card */}
      <TripCard />
    </main>
  );
};

export default Dashboard;
