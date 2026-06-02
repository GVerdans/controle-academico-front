import { ToastContainer } from 'react-toastify';
import Nav from './components/Header/Nav/Nav';
import Footer from './components/Footer/footer';
import AppRoutes from './routes';
import './App.css';

export default function App() {
  return (
    <>
      <ToastContainer />
      <Nav />
      <main className="min-h-[var(--height-main)] bg-gradient-to-r from-slate-800 to-slate-900">
        <AppRoutes />
      </main>
      <Footer />
    </>
  );
}
