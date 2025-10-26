export const getRole = () => {

  return localStorage.getItem('role') || null;
};

export const isAdmin = () => getRole() === 'admin';


export const logout = async () => {
  try {
    await fetch('http://localhost:8080/api/auth/logout', {
      method: 'POST',
      credentials: 'include', 
    });
  } catch (err) {
    console.error('Logout failed:', err);
  }


  localStorage.removeItem('role');
  localStorage.removeItem('cart');

  window.dispatchEvent(new Event('cartUpdated'));
  window.location.href = '/login';
};


export const getCart = () => JSON.parse(localStorage.getItem('cart') || '[]');

export const addToCart = (product) => {
  const cart = getCart();
  const updatedCart = [...cart, { ...product, cartId: Date.now() }];
  localStorage.setItem('cart', JSON.stringify(updatedCart));
  window.dispatchEvent(new Event('cartUpdated'));
};

export const clearCart = () => {
  localStorage.removeItem('cart');
  window.dispatchEvent(new Event('cartUpdated'));
};
