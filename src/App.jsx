import React, { useState } from 'react';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import Home from './pages/Home/Home';
import Liked from './pages/Liked/Liked';
import CartPage from './pages/CartPage/CartPage';

const App = () => {
  const [activeTab, setActiveTab] = useState('home');
  const [cartItems, setCartItems] = useState([]);
  const [likedItems, setLikedItems] = useState([]);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header 
        activeTab={activeTab} 
        setActiveTab={setActiveTab}
        cartItemsCount={cartItems.length}
        likedItemsCount={likedItems.length}
      />
      
     
      <main className="flex-1 w-full">
        {activeTab === 'home' && (
          <Home 
            cartItems={cartItems}
            setCartItems={setCartItems}
            likedItems={likedItems}
            setLikedItems={setLikedItems}
          />
        )}
        
        {activeTab === 'liked' && (
          <Liked 
            cartItems={cartItems}
            setCartItems={setCartItems}
            likedItems={likedItems}
            setLikedItems={setLikedItems}
          />
        )}
        
        {activeTab === 'cart' && (
          <CartPage 
            cartItems={cartItems}
            setCartItems={setCartItems}
          />
        )}
      </main>

      <Footer />
    </div>
  );
};

export default App;