import React from 'react';
import ProductCard from '../../components/ProductCard/ProductCard';
import { useProducts } from '../../hooks/useProducts';
import { FaHeart } from 'react-icons/fa';

const Liked = ({ cartItems, setCartItems, likedItems, setLikedItems }) => {
  const { products } = useProducts();

  const toggleLike = (productId) => {
    setLikedItems(prev => prev.filter(id => id !== productId));
  };

  const addToCart = (product) => {
    setCartItems(prev => {
      const existingItem = prev.find(item => item.id === product.id);
      if (existingItem) {
        return prev.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...prev, { ...product, quantity: 1 }];
      }
    });
  };

  const likedProducts = products.filter(product => likedItems.includes(product.id));

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
        ❤️ Избранное ({likedProducts.length})
      </h2>
      
      {likedProducts.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-3xl shadow-lg">
          <FaHeart className="text-gray-300 text-6xl mx-auto mb-4" />
          <p className="text-gray-500 text-xl">Нет избранных товаров</p>
          <p className="text-gray-400 mt-2">Добавьте товары в избранное</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-6 justify-items-center">
          {likedProducts.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              isLiked={true}
              onLike={toggleLike}
              onAddToCart={addToCart}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Liked;