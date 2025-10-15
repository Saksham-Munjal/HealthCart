export const getRole = () => localStorage.getItem('role') || null;
export const isAdmin = () => getRole() === 'admin';
export const logout = () => {
  localStorage.removeItem('role');
  localStorage.removeItem('cart');
  window.location.href = '/login';
};
export const addToCart = (product) => {
  const cart = JSON.parse(localStorage.getItem('cart') || '[]');
  const updatedCart = [...cart, { ...product, cartId: Date.now() }];
  localStorage.setItem('cart', JSON.stringify(updatedCart));
};
export const getCart = () => JSON.parse(localStorage.getItem('cart') || '[]');
export const clearCart = () => localStorage.removeItem('cart');
export const getToken = () => localStorage.getItem('token');