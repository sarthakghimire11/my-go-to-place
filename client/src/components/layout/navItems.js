const icons = {
  welcome: 'M12 3v3m0 12v3M3 12h3m12 0h3M6 6l2 2m8 8 2 2M18 6l-2 2m-8 8-2 2M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',
  home: 'M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10',
  profile: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm-8 9a8 8 0 0 1 16 0',
  places: 'M7 3v8m-3-8v5a3 3 0 0 0 6 0V3M7 11v10m10 0V3c-3 2-4 6-3 11h3',
  star: 'M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6-5.3-3-5.3 3 1.2-6L3.4 9.3l6-.7z',
  posts: 'M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4',
  menu: 'M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM9 9h6M9 13h6',
  table: 'M3 9h18M5 9l-1 11m15-11 1 11M8 5h8l1 4H7z',
  about: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zm0-10v6m0-10h.01',
};

const item = (to, label, short, icon) => ({ to, label, short, icon: icons[icon] });

const CUSTOMER = [
  item('/', 'Welcome', 'Welcome', 'welcome'),
  item('/feed', 'Home Feed', 'Feed', 'home'),
  item('/profile', 'My Profile', 'Profile', 'profile'),
  item('/restaurants', 'Restaurants', 'Places', 'places'),
  item('/unique-menus', 'Unique Menus', 'Menus', 'star'),
];

const RESTAURANT = [
  item('/', 'Welcome', 'Welcome', 'welcome'),
  item('/dashboard', 'My Posts', 'Posts', 'posts'),
  item('/dashboard/menu', 'Menu', 'Menu', 'menu'),
  item('/dashboard/dining', 'Dining', 'Dining', 'table'),
  item('/dashboard/about', 'About', 'About', 'about'),
  item('/feed', 'Home Feed', 'Feed', 'home'),
  item('/profile', 'My Profile', 'Profile', 'profile'),
];

export const navItemsFor = (role) => (role === 'restaurant' ? RESTAURANT : CUSTOMER);
