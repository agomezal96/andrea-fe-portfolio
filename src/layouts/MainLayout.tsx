import { Outlet } from 'react-router';
import Footer from '../components/molecules/Footer';
import Header from '../components/molecules/Header';
import Tabbar from '../components/molecules/Tabbar';

export default function MainLayout() {
  return (
    <div className="mx-6 md:mx-16 lg:mx-32">
      <Header />
      <Tabbar />
        <Outlet />
      <Footer />
    </div>
  );
}
