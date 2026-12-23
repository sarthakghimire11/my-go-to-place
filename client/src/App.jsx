import { Navigate, Route, Routes } from 'react-router-dom';
import AppShell from './components/layout/AppShell.jsx';
import ForgotPasswordPage from './features/auth/pages/ForgotPasswordPage.jsx';
import LoginPage from './features/auth/pages/LoginPage.jsx';
import RegisterCustomerPage from './features/auth/pages/RegisterCustomerPage.jsx';
import RegisterRestaurantPage from './features/auth/pages/RegisterRestaurantPage.jsx';
import DiningTab from './features/dining/DiningTab.jsx';
import RestaurantsPage from './features/directory/RestaurantsPage.jsx';
import UniqueMenusPage from './features/directory/UniqueMenusPage.jsx';
import FeedPage from './features/feed/FeedPage.jsx';
import LandingPage from './features/landing/LandingPage.jsx';
import AboutManager from './features/owner/about/AboutManager.jsx';
import DiningManager from './features/owner/dining/DiningManager.jsx';
import OwnerLayout from './features/owner/layout/OwnerLayout.jsx';
import MenuManager from './features/owner/menu/MenuManager.jsx';
import PostsManager from './features/owner/posts/PostsManager.jsx';
import ProfilePage from './features/profile/ProfilePage.jsx';
import AboutTab from './features/restaurant/AboutTab.jsx';
import MenuTab from './features/restaurant/MenuTab.jsx';
import PostsTab from './features/restaurant/PostsTab.jsx';
import RestaurantLayout from './features/restaurant/RestaurantLayout.jsx';
import { RequireAuth } from './routes/guards.jsx';

export default function App() {
  return (
    <Routes>
      <Route index element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register/customer" element={<RegisterCustomerPage />} />
      <Route path="/register/restaurant" element={<RegisterRestaurantPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />

      <Route element={<RequireAuth />}>
        <Route element={<AppShell />}>
          <Route path="/feed" element={<FeedPage />} />
          <Route path="/restaurants" element={<RestaurantsPage />} />
          <Route path="/restaurants/:id" element={<RestaurantLayout />}>
            <Route index element={<PostsTab />} />
            <Route path="menu" element={<MenuTab />} />
            <Route path="dine-in" element={<DiningTab />} />
            <Route path="about" element={<AboutTab />} />
          </Route>
          <Route path="/unique-menus" element={<UniqueMenusPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route element={<RequireAuth role="restaurant" />}>
            <Route path="/dashboard" element={<OwnerLayout />}>
              <Route index element={<PostsManager />} />
              <Route path="menu" element={<MenuManager />} />
              <Route path="dining" element={<DiningManager />} />
              <Route path="about" element={<AboutManager />} />
            </Route>
          </Route>
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
