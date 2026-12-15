import { Outlet } from 'react-router';
import Header from './Header';

// The frame around every logged-in page. <Outlet /> shows the page that matches the URL.
function Layout() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-10">
        <Outlet />
      </main>
    </>
  );
}

export default Layout;
