/** The only shape of a restaurant that leaves the API (no owner id or manager names). */
export const toProfile = (r) => ({
  id: r._id,
  name: r.name,
  phone: r.phone,
  logo: r.logo,
  coverImage: r.coverImage,
  bio: r.bio,
  story: r.story,
  address: r.address,
  cuisines: r.cuisines,
  openHour: r.openHour,
  closeHour: r.closeHour,
  takeaway: r.takeaway,
});
