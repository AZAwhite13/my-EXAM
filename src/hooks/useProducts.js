import { useState, useEffect } from 'react';

export const useProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch('https://68b03acd3b8db1ae9c033d61.mockapi.io/uzum');
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        console.log('Data from API:', data);
        
    
        const formattedProducts = data.map(item => ({
          id: item.id,
          name: item.text,
          price: item.price,
          image: item.img,
          inStock: true
        }));
        
        setProducts(formattedProducts);
      } catch (error) {
        console.error('Error fetching products:', error);
        setError(error.message);
       
        setProducts([
          {
            id: 1,
            name: "Болгарка VITALS 125 мм Master VL 10125JS",
            price: "2 462 000",
            image: "https://vitals.ua/image/cache/catalog/demo/electro-tools/ushm/mashina-shlifovalnaya-uglovaya-vitals-ls1275ht/mashina-shlifovalnaya-uglovaya-vitals-ls1275ht-01-1000x765.jpg",
            inStock: true
          },
          {
            id: 2,
            name: "Кислородный концентратор Armed 7F-1L",
            price: "470 000",
            image: "https://www.air-med.ru/images/stories/virtuemart/product/armed_7f5bw.jpg",
            inStock: true
          }
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return { products, loading, error };
};