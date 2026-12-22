import { Navigate, Route, Routes } from 'react-router-dom';
import AppShell from './components/layout/AppShell.jsx';
import ForgotPasswordPage from './features/auth/ForgotPasswordPage.jsx';
import LoginPage from './features/auth/LoginPage.jsx';
import RegisterCustomerPage from './features/auth/RegisterCustomerPage.jsx';
import RegisterRestaurantPage from './features/auth/RegisterRestaurantPage.jsx';
import RestaurantsPage from './features/directory/RestaurantsPage.jsx';
import UniqueMenusPage from './features/directory/UniqueMenusPage.jsx';
import FeedPage from './features/feed/FeedPage.jsx';
import AboutManager from './features/owner/AboutManager.jsx';
import DiningManager from './features/owner/DiningManager.jsx';
import MenuManager from './features/owner/MenuManager.jsx';
import OwnerLayout from './features/owner/OwnerLayout.jsx';
import PostsManager from './features/owner/PostsManager.jsx';
import ProfilePage from './features/profile/ProfilePage.jsx';
import AboutTab from './features/restaurant/AboutTab.jsx';
import DiningTab from './features/restaurant/DiningTab.jsx';
import MenuTab from './features/restaurant/MenuTab.jsx';
import PostsTab from './features/restaurant/PostsTab.jsx';
import RestaurantLayout from './features/restaurant/RestaurantLayout.jsx';
import { RequireAuth } from './routes/guards.jsx';

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register/customer" element={<RegisterCustomerPage />} />
      <Route path="/register/restaurant" element={<RegisterRestaurantPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />

      <Route element={<AppShell />}>
        <Route index element={<FeedPage />} />
        <Route element={<RequireAuth />}>
          <Route path="/restaurants" element={<RestaurantsPage />} />
          <Route path="/restaurants/:id" element={<RestaurantLayout />}>
            <Route index element={<PostsTab />} />
            <Route path="menu" element={<MenuTab />} />
            <Route path="dine-in" element={<DiningTab />} />
            <Route path="about" element={<AboutTab />} />
          </Route>
          <Route path="/unique-menus" element={<UniqueMenusPage />} />
          <Route path="/profile" element={<ProfilePage />} />
        </Route>
      </Route>

      <Route element={<RequireAuth role="restaurant" />}>
        <Route path="/dashboard" element={<OwnerLayout />}>
          <Route index element={<PostsManager />} />
          <Route path="menu" element={<MenuManager />} />
          <Route path="dining" element={<DiningManager />} />
          <Route path="about" element={<AboutManager />} />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
