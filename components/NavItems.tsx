import { Link, NavLink } from 'react-router';
import { sidebarItems } from '../app/constants/index';
import { cn } from '~/lib/utils';

interface Props {
  handleClick?: () => void;
}

const NavItems = ({ handleClick }: Props) => {
  const user = {
    name: 'Adrian',
    email: 'contact@jsmastery.pro',
    imageUrl: '/assets/images/david.webp',
  };

  return (
    <section className='nav-items'>
      {/* Logo and title */}
      <Link to='/' className='link-logo'>
        <img src='/assets/icons/logo.svg' alt='logo' className='size-[30px]' />
        <h1>Tourvisto</h1>
      </Link>

      {/* Navigation bar */}
      <div className='container'>
        <nav>
          {sidebarItems.map(({ id, href, icon, label }) => (
            <NavLink to={href} key={id}>
              {({ isActive }: { isActive: boolean }) => (
                <div
                  onClick={handleClick}
                  className={cn('group nav-item', {
                    'bg-primary-100 !text-white': isActive,
                  })}
                >
                  <img
                    src={icon}
                    alt={label}
                    className={`group-hover:brightness-0 size-5 group-hover:invert ${isActive ? 'brightness-0 invert' : 'text-dark-200'}`}
                  />
                  {label}
                </div>
              )}
            </NavLink>
          ))}
        </nav>

        {/* User/Footer */}
        <footer className='nav-footer'>
          <img
            src={user?.imageUrl || '/assets/images/david.webp'}
            alt={user?.name || 'David'}
          />
          <article>
            <h2>{user?.name}</h2>
            <p>{user?.email}</p>
          </article>
          <button
            onClick={() => {
              console.log('logout');
            }}
            className='cursor-pointer'
          >
            <img
              src='/assets/icons/logout.svg'
              alt='logout'
              className='size-6'
            />
          </button>
        </footer>
      </div>
    </section>
  );
};

export default NavItems;
