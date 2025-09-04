export const can = (user, permission) => {
  if (!user || !user.permissions) {
    return false; // No user or permissions defined
  }
  return user.permissions.includes(permission); // Check if the user has the required permission
}