import React, { useState } from 'react';

const ProductPage = () => {
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState('M');

  const product = {
    name: "Premium Minimalist Watch",
    price: 199.00,
    description: "A sophisticated timepiece for the modern professional. Featuring a genuine leather strap, sapphire crystal glass, and water resistance up to 50 meters.",
    features: [
      "Swiss Quartz movement",
      "316L Stainless steel case",
      "2-year international warranty",
      "Eco-friendly packaging"
    ],
    images: [
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=800",
    ],
    sizes: ['S', 'M', 'L', 'XL']
  };

  return (
    <div className="min-h-screen bg-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="lg:grid lg:grid-cols-2 lg:items-start lg:gap-x-12">
          
          {/* Left: Image Gallery */}
          <div className="flex flex-col">
            <div className="overflow-hidden rounded-xl bg-gray-100">
              <img
                src={product.images[0]}
                alt={product.name}
                className="h-full w-full object-cover object-center transition-transform hover:scale-105 duration-500"
              />
            </div>
          </div>

          {/* Right: Product Info */}
          <div className="mt-10 px-4 sm:mt-16 sm:px-0 lg:mt-0">
            <h1 className="text-4xl font-bold tracking-tight text-gray-900">{product.name}</h1>
            
            <div className="mt-3">
              <p className="text-3xl tracking-tight text-gray-900">${product.price}</p>
            </div>

            <div className="mt-6">
              <h3 className="sr-only">Description</h3>
              <p className="text-base text-gray-700 leading-7">{product.description}</p>
            </div>

            <div className="mt-8">
              {/* Size Picker */}
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-medium text-gray-900">Size</h3>
              </div>
              <div className="mt-4 grid grid-cols-4 gap-4">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`flex items-center justify-center rounded-md border py-3 px-4 text-sm font-medium uppercase transition-all
                      ${selectedSize === size 
                        ? 'border-black bg-black text-white' 
                        : 'border-gray-200 bg-white text-gray-900 hover:bg-gray-50'}`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-10 flex flex-col space-y-4 sm:flex-row sm:space-x-4 sm:space-y-0">
              {/* Quantity Selector */}
              <div className="flex items-center border border-gray-300 rounded-md">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-4 py-2 hover:bg-gray-100">-</button>
                <span className="px-4 py-2 font-medium">{quantity}</span>
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-4 py-2 hover:bg-gray-100">+</button>
              </div>

              <button className="flex flex-1 items-center justify-center rounded-md bg-indigo-600 px-8 py-3 text-base font-medium text-white hover:bg-indigo-700 focus:outline-none transition-colors">
                Add to Cart
              </button>
            </div>

            {/* Features List */}
            <section className="mt-12 border-t border-gray-200 pt-8">
              <h3 className="text-sm font-medium text-gray-900">Highlights</h3>
              <div className="mt-4">
                <ul className="list-disc space-y-2 pl-4 text-sm text-gray-600">
                  {product.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
              </div>
            </section>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ProductPage;