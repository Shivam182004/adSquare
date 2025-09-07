import { ScrollToTop } from './components/ScrollToTop';
import { AppRoutes } from './routes';
import { ToastContainer, Slide } from 'react-toastify';

function App() {
  return (
    <>
    <ScrollToTop/>
      <ToastContainer
        position="top-center"
        autoClose={3000}
        hideProgressBar
        closeButton={false}
        toastClassName={() => "!p-0 !bg-transparent !shadow-none !overflow-visible"}
        transition={Slide}
      />
      <AppRoutes />
    </>
  );
}

export default App;