import { Router } from 'express';
import { authRoutes } from './auth/auth.routes.js';
import feed from './feed/feed.routes.js';
import owner from './owner/owner.routes.js';
import reservations from './reservations/reservation.routes.js';
import restaurants from './restaurants/restaurant.routes.js';
import { userRoutes } from './users/user.routes.js';

export function apiRouter(limiters) {
  const router = Router();
  router.use('/auth', authRoutes(limiters));
  router.use('/feed', feed);
  router.use('/restaurants', restaurants);
  router.use('/reservations', reservations);
  router.use('/owner', owner);
  router.use('/users', userRoutes(limiters));
  return router;
}
