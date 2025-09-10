import React, { useState } from 'react';

export default function OrderPage() {
  const [selectedItem, setSelectedItem] = useState('');
  const [quantity, setQuantity] = useState(1);

  const menuItems = [
    { name: 'Cappuccino', price: 3.5 },
    { name: 'Latte', price: 4 },
    { name: 'Espresso', price: 2.5 },
    { name: 'Mocha', price: 4.5 },
    { name: 'Croissant', price: 2 },
  ];

  const handleOrder = () => {
    if (!selectedItem) {
      alert('Please select an item to order!');
      return;
    }
    alert(`You ordered ${quantity} x ${selectedItem}. Thank you for your purchase!`);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-yellow-50 to-yellow-100 text-gray-800 p-6">
      <h1 className="text-4xl font-bold mb-4 text-yellow-900">Cafe Order</h1>
      <p className="text-lg text-yellow-700 mb-8">Select your favorite items and place your order!</p>

      <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-md">
        <h2 className="text-2xl font-semibold mb-4">Menu</h2>
        <ul className="mb-6 space-y-3">
          {menuItems.map((item) => (
            <li
  key={item.name}
  onClick={() => setSelectedItem(item.name)}
  className={`flex justify-between items-center p-3 rounded cursor-pointer ${
    selectedItem === item.name ? 'bg-yellow-100 font-semibold' : 'hover:bg-yellow-50'
  }`}
>
  <span>{item.name}</span>
  <span>${item.price.toFixed(2)}</span>
</li>
          ))}
        </ul>

        <div className="mb-6">
          <label className="block text-sm font-medium mb-1">Quantity:</label>
          <input
            type="number"
            min="1"
            value={quantity}
            onChange={(e) => setQuantity(parseInt(e.target.value))}
            className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-400"
          />
        </div>

        <button
          onClick={handleOrder}
          className="w-full bg-yellow-500 hover:bg-yellow-600 text-white font-bold py-3 rounded-lg transition-all duration-200 shadow-md hover:shadow-lg"
        >
          Buy Now
        </button>
      </div>
    </div>
  );
}
