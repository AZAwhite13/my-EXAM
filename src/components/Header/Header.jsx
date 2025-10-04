import React from 'react';
import { FaHeart, FaShoppingCart, FaUser, FaSearch } from 'react-icons/fa';

const Header = ({ activeTab, setActiveTab, cartItemsCount, likedItemsCount }) => {
  return (
    <header className="border-b border-gray-200 bg-white sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
        
          <img src="./Link.svg" alt="" />
        
          <div className="flex-1 max-w-2xl mx-8">
            <div className="relative">
              <input
                type="text"
                placeholder="Поиск товаров..."
                className="w-full px-6 py-3 pl-12 pr-6 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg"
              />
              <FaSearch className="absolute left-4 top-3.5 text-gray-400 text-xl" />
            </div>
          </div>

         
          <div className="flex items-center gap-6">
            <button 
              className={`p-3 relative rounded-lg transition-colors ${
                activeTab === 'liked' 
                  ? 'bg-red-50 text-red-500' 
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
              onClick={() => setActiveTab('liked')}
            >
              <FaHeart className="text-2xl" />
              {likedItemsCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full w-6 h-6 text-sm flex items-center justify-center font-bold">
                  {likedItemsCount}
                </span>
              )}
            </button>

            <button 
              className={`p-3 relative rounded-lg transition-colors ${
                activeTab === 'cart' 
                  ? 'bg-blue-50 text-blue-500' 
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
              onClick={() => setActiveTab('cart')}
            >
              <FaShoppingCart className="text-2xl" />
              {cartItemsCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-blue-500 text-white rounded-full w-6 h-6 text-sm flex items-center justify-center font-bold">
                  {cartItemsCount}
                </span>
              )}
            </button>

            <button className="p-3 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
              <FaUser className="text-2xl" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;