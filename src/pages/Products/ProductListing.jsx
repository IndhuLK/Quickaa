import React, { useState, useMemo } from 'react';
import { LayoutGrid, List, Filter, X } from 'lucide-react';

const ProductListing = () => {
  const [viewMode, setViewMode] = useState('grid');
  const [activeCategory, setActiveCategory] = useState('All');
  const [priceRange, setPriceRange] = useState(1000);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const categories = ['All', 'Electronics', 'Footwear', 'Accessories', 'Apparel'];
  const products = [
    { id: 1, name: "Wireless Headphones", price: 299, category: "Electronics", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500" },
    { id: 2, name: "Leather Boots", price: 150, category: "Footwear", image: "https://images.unsplash.com/photo-1520639889410-704146083215?w=500" },
    { id: 3, name: "Smart Watch", price: 399, category: "Electronics", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500" },
    { id: 4, name: "Canvas Backpack", price: 80, category: "Accessories", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500" },
    { id: 5, name: "Cotton T-Shirt", price: 40, category: "Apparel", image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=500" },
  ];

  const filteredProducts = useMemo(() => {
    return products.filter(p => 
      (activeCategory === 'All' || p.category === activeCategory) && 
      p.price <= priceRange
    );
  }, [activeCategory, priceRange]);

  return (
    <div className="min-h-screen bg-white">
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="fixed inset-0 bg-black/50" onClick={() => setIsSidebarOpen(false)} />
          <div className="fixed inset-y-0 left-0 w-72 bg-white p-6 shadow-2xl">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-xl font-bold text-black">Filters</h2>
              <X className="cursor-pointer text-black" onClick={() => setIsSidebarOpen(false)} />
            </div>
            <SidebarContent 
              categories={categories} 
              activeCategory={activeCategory} 
              setActiveCategory={setActiveCategory} 
              priceRange={priceRange} 
              setPriceRange={setPriceRange} 
            />
          </div>
        </div>
      )}

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex gap-x-10">
          
          {/* Desktop Sidebar */}
          <aside className="hidden w-64 shrink-0 lg:block border-r border-gray-100 pr-8">
            <h2 className="text-lg font-bold mb-6 text-black uppercase tracking-wider">Filters</h2>
            <SidebarContent 
              categories={categories} 
              activeCategory={activeCategory} 
              setActiveCategory={setActiveCategory} 
              priceRange={priceRange} 
              setPriceRange={setPriceRange} 
            />
          </aside>

          {/* Main Content */}
          <main className="flex-1">
            <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-gray-100 pb-6">
              <div>
                <h1 className="text-3xl font-extrabold text-black">
                  {activeCategory === 'All' ? 'Our Collection' : activeCategory}
                </h1>
                <p className="mt-1 text-sm text-gray-500">Showing {filteredProducts.length} items</p>
              </div>

              <div className="flex items-center gap-3">
                <button 
                  onClick={() => setIsSidebarOpen(true)}
                  className="lg:hidden flex items-center gap-2 border border-gray-200 px-4 py-2 rounded-lg bg-white hover:bg-[#fdefef] transition-colors">
                  <Filter size={18} /> Filters
                </button>

                <div className="flex items-center border border-gray-200 rounded-lg bg-white p-1 shadow-sm">
                  <button 
                    onClick={() => setViewMode('grid')}
                    className={`p-2 rounded-md transition-all ${viewMode === 'grid' ? 'bg-[#e61e26] text-white' : 'text-gray-400 hover:text-black'}`}>
                    <LayoutGrid size={20} />
                  </button>
                  <button 
                    onClick={() => setViewMode('list')}
                    className={`p-2 rounded-md transition-all ${viewMode === 'list' ? 'bg-[#e61e26] text-white' : 'text-gray-400 hover:text-black'}`}>
                    <List size={20} />
                  </button>
                </div>
              </div>
            </div>

            {/* Product List/Grid Wrapper */}
            <div className={viewMode === 'grid' 
              ? "grid grid-cols-1 gap-8 sm:grid-cols-2 xl:grid-cols-3" 
              : "flex flex-col gap-6"
            }>
              {filteredProducts.map((product) => (
                <div key={product.id} className={`group bg-white border border-gray-100 rounded-2xl overflow-hidden transition-all hover:shadow-xl hover:border-[#fdefef] ${viewMode === 'list' ? 'flex flex-col sm:flex-row h-auto sm:h-56' : ''}`}>
                  <div className={`${viewMode === 'list' ? 'w-full sm:w-64 shrink-0' : 'aspect-[4/5]'} overflow-hidden bg-gray-50`}>
                    <img src={product.image} alt={product.name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
                  </div>
                  <div className="p-5 flex flex-col justify-between flex-1">
                    <div>
                      <span className="text-[10px] tracking-widest text-[#e61e26] font-bold uppercase">{product.category}</span>
                      <h3 className="font-bold text-black text-lg mt-1 group-hover:text-[#e61e26] transition-colors">{product.name}</h3>
                      {viewMode === 'list' && <p className="text-sm text-gray-500 mt-2 line-clamp-2">Premium quality {product.category} designed for comfort and durability.</p>}
                    </div>
                    <div className="flex items-center justify-between mt-6">
                      <span className="text-2xl font-black text-black">${product.price}</span>
                      <button className="bg-[#e61e26] text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-lg shadow-[#e61e26]/20 hover:bg-black transition-all transform active:scale-95">
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

const SidebarContent = ({ categories, activeCategory, setActiveCategory, priceRange, setPriceRange }) => (
  <div className="space-y-10">
    <div>
      <h3 className="text-xs font-black text-gray-400 mb-5 uppercase tracking-[0.2em]">Categories</h3>
      <div className="flex flex-col gap-2">
        {categories.map(cat => (
          <button 
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`text-left px-4 py-3 rounded-xl text-sm font-medium transition-all ${activeCategory === cat ? 'bg-[#fdefef] text-[#e61e26] shadow-sm' : 'text-gray-600 hover:bg-gray-50'}`}>
            {cat}
          </button>
        ))}
      </div>
    </div>
    <div>
      <h3 className="text-xs font-black text-gray-400 mb-5 uppercase tracking-[0.2em]">Max Price: <span className="text-black">${priceRange}</span></h3>
      <input 
        type="range" min="0" max="1000" step="10" 
        value={priceRange} 
        onChange={(e) => setPriceRange(e.target.value)}
        className="w-full h-1.5 bg-gray-100 rounded-lg appearance-none cursor-pointer accent-[#e61e26]" 
      />
      <div className="flex justify-between mt-3 text-[10px] font-bold text-gray-400 uppercase">
        <span>Min $0</span>
        <span>Max $1000</span>
      </div>
    </div>
  </div>
);

export default ProductListing;