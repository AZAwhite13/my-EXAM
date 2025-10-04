import React from 'react';
import { FaShoppingCart, FaTrash, FaTelegram } from 'react-icons/fa';

const CartPage = ({ cartItems, setCartItems }) => {
  const BOT_TOKEN = "8344958378:AAFZRgfSDUee-96TMxx-_Kv6T8nymr3DVDY";
  const CHAT_ID = "-1003038719479";

  const removeFromCart = (productId) => {
    setCartItems(prev => prev.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity < 1) return;
    setCartItems(prev =>
      prev.map(item =>
        item.id === productId
          ? { ...item, quantity: newQuantity }
          : item
      )
    );
  };

  const getTotalPrice = () => {
    return cartItems.reduce((total, item) => {
      const price = parseInt(item.price.toString().replace(/\s/g, '')) || 0;
      return total + (price * item.quantity);
    }, 0);
  };

  const sendOrderToTelegram = async () => {
    if (cartItems.length === 0) {
      alert('🛒 Корзина пуста!');
      return;
    }

    const orderMessage = `
🛒 *НОВЫЙ ЗАКАЗ PROTECH*

*Товары в заказе:*
${cartItems.map(item => `
📦 *${item.name}*
💰 Цена: ${item.price} сум
🔢 Количество: ${item.quantity} шт.
💵 Сумма: ${((parseInt(item.price.toString().replace(/\s/g, '')) || 0) * item.quantity).toLocaleString()} сум
━━━━━━━━━━━━━━━━━━━━
`).join('')}

💰 *Общая сумма заказа:* ${getTotalPrice().toLocaleString()} сум
📦 *Всего товаров:* ${cartItems.reduce((total, item) => total + item.quantity, 0)} шт.
⏰ *Время заказа:* ${new Date().toLocaleString('ru-RU')}
🎉 *Спасибо за заказ!*
    `.trim();

    try {
      const response = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          chat_id: CHAT_ID,
          text: orderMessage,
          parse_mode: 'Markdown'
        })
      });

      const result = await response.json();
      
      if (response.ok) {
        alert('✅ Заказ успешно отправлен в Telegram!');
        setCartItems([]);
      } else {
        alert(`❌ Ошибка отправки: ${result.description || 'Неизвестная ошибка'}`);
      }
    } catch (error) {
      console.error('Ошибка отправки заказа:', error);
      alert('❌ Ошибка сети при отправке заказа');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
        🛒 Корзина ({cartItems.length})
      </h2>
      
      {cartItems.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-3xl shadow-lg">
          <FaShoppingCart className="text-gray-300 text-6xl mx-auto mb-4" />
          <p className="text-gray-500 text-xl">Корзина пуста</p>
          <p className="text-gray-400 mt-2">Добавьте товары из каталога</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Список товаров */}
          <div className="lg:col-span-2 space-y-4">
            {cartItems.map(item => (
              <div key={item.id} className="border-2 border-gray-200 rounded-2xl p-6 flex items-center gap-6 bg-white shadow-lg hover:shadow-xl transition-shadow">
                <img 
                  src={item.image} 
                  alt={item.name}
                  className="w-20 h-20 object-contain rounded-xl"
                  onError={(e) => {
                    e.target.src = `https://via.placeholder.com/150x150?text=Product${item.id}`;
                  }}
                />
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 text-lg mb-2">{item.name}</h3>
                  <div className="text-xl font-bold text-blue-600">{item.price} сум</div>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-3 bg-gray-100 rounded-xl p-2">
                    <button 
                      className="w-10 h-10 flex items-center justify-center hover:bg-gray-200 rounded-lg transition-colors text-lg font-bold"
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    >
                      -
                    </button>
                    <span className="px-4 font-bold text-lg min-w-[40px] text-center">{item.quantity}</span>
                    <button 
                      className="w-10 h-10 flex items-center justify-center hover:bg-gray-200 rounded-lg transition-colors text-lg font-bold"
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    >
                      +
                    </button>
                  </div>
                  
                  <button 
                    onClick={() => removeFromCart(item.id)}
                    className="p-3 text-red-600 hover:bg-red-50 rounded-xl transition-colors"
                    title="Удалить из корзины"
                  >
                    <FaTrash className="text-xl" />
                  </button>
                </div>
              </div>
            ))}
          </div>
          
        
          <div className="bg-white rounded-2xl p-6 shadow-xl border-2 border-blue-100 h-fit sticky top-24">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Итог заказа</h3>
            
            <div className="space-y-4 mb-6">
              <div className="flex justify-between text-gray-600 text-lg">
                <span>Товары:</span>
                <span>{cartItems.reduce((total, item) => total + item.quantity, 0)} шт.</span>
              </div>
              <div className="flex justify-between text-gray-600 text-lg">
                <span>Доставка:</span>
                <span className="text-green-600 font-semibold">Бесплатно</span>
              </div>
              <div className="border-t border-gray-300 pt-4">
                <div className="flex justify-between text-2xl font-bold text-gray-900">
                  <span>Итого:</span>
                  <span className="text-blue-600">{getTotalPrice().toLocaleString()} сум</span>
                </div>
              </div>
            </div>
            
            <button 
              onClick={sendOrderToTelegram}
              className="w-full bg-gradient-to-r from-green-500 to-teal-600 text-white py-4 rounded-xl font-bold text-lg hover:from-green-600 hover:to-teal-700 transition-all duration-300 flex items-center justify-center gap-3 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              <FaTelegram className="text-2xl" />
              Отправить заказ в Telegram
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartPage;