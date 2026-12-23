import { Router } from 'express';
import { ROLES } from '../../config/constants.js';
import { authenticate, requireRole } from '../../middleware/auth.js';
import menu from './menu/menu.routes.js';
import { loadOwnRestaurant } from './ownRestaurant.js';
import posts from './posts/posts.routes.js';
import profile from './profile/profile.routes.js';
import reservations from './reservations/reservations.routes.js';
import tables from './tables/tables.routes.js';

const router = Router();
router.use(authenticate, requireRole(ROLES.RESTAURANT), loadOwnRestaurant);
router.use('/profile', profile);
router.use('/posts', posts);
router.use('/menu', menu);
router.use('/tables', tables);
router.use('/reservations', reservations);
export default router;
