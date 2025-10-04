import React from 'react';
import { FaHeart, FaShoppingCart } from 'react-icons/fa';

const ProductCard = ({ 
  product, 
  isLiked, 
  onLike, 
  onAddToCart 
}) => {
  return (
    <div className="border-2 border-gray-200 rounded-2xl p-6 space-y-4 hover:shadow-2xl transition-all duration-300 bg-white hover:border-blue-200">
    
      <div className="flex items-center gap-3">
        <button 
          onClick={() => onLike(product.id)}
          className={`p-2 rounded-full transition-all duration-300 ${
            isLiked 
              ? 'bg-red-500 text-white shadow-lg' 
              : 'bg-gray-100 text-gray-600 hover:bg-red-100 hover:text-red-500'
          }`}
        >
          <FaHeart className={`text-lg ${isLiked ? 'animate-pulse' : ''}`} />
        </button>
        <span className="text-sm text-gray-600">Нравится</span>
      </div>


      <div className="flex justify-center">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-32 h-32 object-contain transition-transform duration-300 hover:scale-110"
          onError={(e) => {
            e.target.src = `https://via.placeholder.com/200x200?text=Product${product.id}`;
          }}
        />
      </div>

      <h3 className="text-base font-semibold text-gray-900 text-center leading-tight min-h-[48px] flex items-center justify-center line-clamp-2">
        {product.name}
      </h3>


      <div className="text-center">
        <div className="text-xl font-bold text-gray-900">{product.price} сум</div>
      </div>

     
      <button 
        onClick={() => onAddToCart(product)}
        className="w-full bg-gray-900 text-white py-3 rounded-xl font-semibold hover:bg-gray-800 transition-all duration-300 flex items-center justify-center gap-3 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
      >
        <FaShoppingCart className="text-lg" />
        В корзину
      </button>
    </div>
  );
};

export default ProductCard;