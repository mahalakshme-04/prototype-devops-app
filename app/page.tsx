'use client';
import { useState } from 'react';

const products = [
  { id: 1, name: 'Sourdough Loaf', price: '$8.00', time: '45 min' },
  { id: 2, name: 'Rye Bread', price: '$7.50', time: '30 min' },
];

export default function BakeryPage() {
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <div className="max-w-2xl mx-auto mt-10">
      <h2 className="text-2xl mb-6">Today's Fresh Bakes</h2>
      <div className="grid gap-4">
        {products.map((p) => (
          <div key={p.id} className="p-4 border-2 rounded-lg border-stone-300 hover:border-orange-300 cursor-pointer"
               onClick={() => setSelected(p.name)}>
            <h3 className="font-bold text-lg">{p.name}</h3>
            <p>{p.price} - Next bake: {p.time}</p>
          </div>
        ))}
      </div>
      {selected && (
        <div className="mt-8 p-4 bg-orange-100 rounded">
          <p>Ordering: {selected}. It will be fresh and warm!</p>
        </div>
      )}
    </div>
  );
}
