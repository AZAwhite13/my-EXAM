import React from 'react';
import WelcomeSection from '../../components/WelcomeSection/WelcomeSection';
import CategoriesSection from '../../components/CategoriesSection/CategoriesSection';
import ProductCard from '../../components/ProductCard/ProductCard';
import { useProducts } from '../../hooks/useProducts';

const Home = ({ cartItems, setCartItems, likedItems, setLikedItems }) => {
  const { products, loading, error } = useProducts();

  const toggleLike = (productId) => {
    setLikedItems(prev => 
      prev.includes(productId) 
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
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

  if (loading) {
    return (
      <div className="flex justify-center items-center py-20 min-h-[60vh]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <span className="text-gray-600 text-lg">Загрузка товаров...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="bg-red-50 border border-red-200 rounded-2xl p-6 text-center mb-8">
          <p className="text-red-600 text-lg">Ошибка загрузки: {error}</p>
          <p className="text-gray-600 mt-2">Используются демо-данные</p>
        </div>
        <WelcomeSection />
        <CategoriesSection />
        <ProductsGrid 
          products={products}
          likedItems={likedItems}
          toggleLike={toggleLike}
          addToCart={addToCart}
        />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <WelcomeSection />
      <CategoriesSection />
      <ProductsGrid 
        products={products}
        likedItems={likedItems}
        toggleLike={toggleLike}
        addToCart={addToCart}
      />
    </div>
  );
};

const ProductsGrid = ({ products, likedItems, toggleLike, addToCart }) => (
  <section className="text-center mt-8">
    <h2 className="text-3xl font-bold text-gray-900 mb-8">Популярные товары</h2>
    
    {products.length === 0 ? (
      <div className="text-center py-16 bg-white rounded-3xl shadow-lg">
        <p className="text-gray-500 text-xl">Товары не найдены</p>
      </div>
    ) : (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-6 justify-items-center">
        {products.map(product => (
          <ProductCard
            key={product.id}
            product={product}
            isLiked={likedItems.includes(product.id)}
            onLike={toggleLike}
            onAddToCart={addToCart}
          />
        ))}
      </div>
    )}
  </section>
);

export default Home;