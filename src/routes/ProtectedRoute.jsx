import { createBrowserRouter } from 'react-router-dom';
import App from '../App';
import Login from '../pages/Login';
import Profile from '../pages/Profile';
import Settings from '../pages/Settings';
import ErrorPage from '../pages/ErrorPage';
import ProtectedRoute from './ProtectedRouteWrapper'; 

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    errorElement: <ErrorPage />,
  },
  {
    path: '/login',
    element: <Login />,
  },
  {
    path: '/profile',
    element: <ProtectedRoute><Profile /></ProtectedRoute>,
    children: [
      {
        path: 'settings',
        element: <Settings />,
      }
    ]
  }
]);

export default router;
