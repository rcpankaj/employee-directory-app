import { Outlet } from 'react-router';
import Header from './Header';

// The frame around every logged-in page. <Outlet /> shows the page that matches the URL.
function Layout() {
  return (
    <>
      <Header />
      <main className="p-4 sm:p-6">
        <Outlet />
      </main>
    </>
  );
}

export default Layout;
