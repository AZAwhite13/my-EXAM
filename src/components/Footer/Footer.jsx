import React from 'react';
import { FaTelegram, FaInstagram, FaFacebook, FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className=" text-white mt-16">
      <div className="max-w-7xl mx-auto px-6 py-12">
     
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
        
          <div className="space-y-4">
             <img src="./public/Link.svg" alt="" />
          
            <div className="flex space-x-4">
              <a href="#" className="text-gray-600 hover:text-blue-600 transition-colors">
                <FaTelegram className="text-2xl" />
              </a>
              <a href="#" className="text-gray-600 hover:text-pink-600 transition-colors">
                <FaInstagram className="text-2xl" />
              </a>
              <a href="#" className="text-gray-600 hover:text-blue-600 transition-colors">
                <FaFacebook className="text-2xl" />
              </a>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-black">Контакты</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-black-300">
                <FaPhone className="text-blue-600" />
                <span className='text-black'>+998-78 555-35-00</span>
              </div>
              <div className="flex items-center space-x-3 text-black-300">
                <FaEnvelope className="text-blue-600" />
                <span className='text-black'>info@zon.uz</span>
              </div>
              <div className="flex items-center space-x-3 text-black-300">
                <FaMapMarkerAlt className="text-blue-600" />
                <span className='text-black'>Ташкент, Узбекистан</span>
              </div>
            </div>
          </div>

        
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-black">Категории</h4>
            <ul className="space-y-2 text-black">
              <li><a href="#" className="hover:text-blue-300 transition-colors">Электроинструменты</a></li>
              <li><a href="#" className="hover:text-blue-300 transition-colors">Строительная техника</a></li>
              <li><a href="#" className="hover:text-blue-300 transition-colors">Бытовая техника</a></li>
              <li><a href="#" className="hover:text-blue-300 transition-colors">Смартфоны и гаджеты</a></li>
              <li><a href="#" className="hover:text-blue-300 transition-colors">Автотовары</a></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-black">Информация</h4>
            <ul className="space-y-2 text-black">
              <li><a href="#" className="hover:text-blue-300 transition-colors">О нас</a></li>
              <li><a href="#" className="hover:text-blue-300 transition-colors">Доставка и оплата</a></li>
              <li><a href="#" className="hover:text-blue-300 transition-colors">Гарантия</a></li>
              <li><a href="#" className="hover:text-blue-300 transition-colors">Возврат товара</a></li>
              <li><a href="#" className="hover:text-blue-300 transition-colors">Контакты</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-gray-400 text-sm">
            
            </div>
           
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;