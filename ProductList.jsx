import React from 'react';
import { useDispatch } from 'react-redux';
import { addItem } from './CartSlice';

const plants = [
  { id: 1, name: 'Monstera', price: 15, category: 'Indoor' },
  { id: 2, name: 'Fiddle Leaf', price: 20, category: 'Indoor' },
  { id: 3, name: 'Snake Plant', price: 12, category: 'Indoor' },
  { id: 4, name: 'Aloe Vera', price: 10, category: 'Outdoor' },
  { id: 5, name: 'Rose', price: 8, category: 'Outdoor' },
  { id: 6, name: 'Tulip', price: 7, category: 'Outdoor' },
  { id: 7, name: 'Lavender', price: 9, category: 'Herbs' },
  { id: 8, name: 'Mint', price: 5, category: 'Herbs' },
  { id: 9, name: 'Basil', price: 6, category: 'Herbs' },
];

export default function ProductList() {
  const dispatch = useDispatch();
  const categories = [...new Set(plants.map(p => p.category))];

  return (
    <div>
      {categories.map(cat => (
        <div key={cat}>
          <h2>{cat}</h2>
          <div style={{ display: 'flex', gap: '10px' }}>
            {plants.filter(p => p.category === cat).map(plant => (
              <div key={plant.id} style={{ border: '1px solid #ccc', padding: '10px' }}>
                <h3>{plant.name}</h3>
                <p>${plant.price}</p>
                <button onClick={() => dispatch(addItem({ ...plant, quantity: 1 }))}>Add to Cart</button>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
