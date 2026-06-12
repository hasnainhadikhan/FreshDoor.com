import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, useLocation, Link } from 'react-router-dom';
import { allProducts, getProductById } from '../data/products';
import { useCart } from '../hooks/useCart';
import ProductCard from '../components/products/ProductCard';
import Button from '../components/ui/Button';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { addToCart } = useCart();

  const product = getProductById(id);

  const [pricingMode, setPricingMode] = useState(location.state?.pricingMode || 'wholesale');

  const isWholesale = pricingMode === 'wholesale';
  const price = product ? (isWholesale ? product.wholesalePrice : product.retailPrice) : 0;
  const oldPrice = product ? (isWholesale ? product.wholesaleOldPrice : product.retailOldPrice) : null;
  const moq = product ? (isWholesale ? product.moq : 1) : 1;

  const [quantity, setQuantity] = useState(moq);

  // Reset quantity and scroll when navigating between products (e.g. via related cards)
  useEffect(() => {
    if (product) {
      setQuantity(pricingMode === 'wholesale' ? product.moq : 1);
    }
    window.scrollTo(0, 0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  // Keep quantity valid when switching pricing modes
  const handleModeChange = (mode) => {
    setPricingMode(mode);
    const newMoq = mode === 'wholesale' ? product.moq : 1;
    setQuantity(newMoq);
  };

  if (!product) {
    return (
      <div className="min-h-screen bg-[#f7f9f2] pt-28 pb-20 flex flex-col items-center justify-center text-center gap-4">
        <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center text-4xl shadow-sm">🔍</div>
        <h3 className="text-xl font-black text-slate-800">Product not found</h3>
        <p className="text-slate-500 font-medium">This item may have been removed from today's catalog.</p>
        <Button onClick={() => navigate('/products')} className="mt-2">
          Back to catalog
        </Button>
      </div>
    );
  }

  const discount = oldPrice ? Math.round(((oldPrice - price) / oldPrice) * 100) : 0;
  const savings = (oldPrice ? oldPrice - price : 0) * quantity;

  const relatedProducts = allProducts
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="min-h-screen bg-[#f7f9f2] pt-28 pb-20">
      <div className="container mx-auto px-4 md:px-6">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm font-bold text-slate-400 mb-8">
          <Link to="/" className="hover:text-[#3d633d] transition-colors">Home</Link>
          <span>/</span>
          <Link to="/products" className="hover:text-[#3d633d] transition-colors">Catalog</Link>
          <span>/</span>
          <span className="text-slate-700">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mb-16">

          {/* Left: Product Visual */}
          <div className="bg-white rounded-[2rem] border border-slate-100 shadow-sm p-8 flex flex-col">
            <div className="flex justify-between items-start">
              <span className="text-[10px] font-black uppercase tracking-widest text-emerald-500 bg-emerald-50 px-3 py-1.5 rounded-full">
                In Stock
              </span>
              {discount > 0 && (
                <span className="text-[10px] font-black uppercase tracking-widest text-amber-600 bg-amber-50 px-3 py-1.5 rounded-full">
                  {discount}% off
                </span>
              )}
            </div>
            <div className="flex-1 flex items-center justify-center py-16">
              <div className="w-48 h-48 flex items-center justify-center bg-slate-50 rounded-[2rem] text-[7rem] leading-none">
                {product.icon || '🍎'}
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="bg-slate-50 rounded-xl py-3 px-2">
                <p className="text-lg">🚚</p>
                <p className="text-[10px] font-black uppercase tracking-wider text-slate-500 mt-1">Next-day delivery</p>
              </div>
              <div className="bg-slate-50 rounded-xl py-3 px-2">
                <p className="text-lg">🌅</p>
                <p className="text-[10px] font-black uppercase tracking-wider text-slate-500 mt-1">Mandi-fresh daily</p>
              </div>
              <div className="bg-slate-50 rounded-xl py-3 px-2">
                <p className="text-lg">↩️</p>
                <p className="text-[10px] font-black uppercase tracking-wider text-slate-500 mt-1">Easy returns</p>
              </div>
            </div>
          </div>

          {/* Right: Product Info & Actions */}
          <div className="flex flex-col">
            <p className="text-xs font-black uppercase tracking-widest text-[#3d633d] mb-2">
              {product.category}
            </p>
            <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight mb-2">
              {product.name}
            </h1>
            {product.tagline && (
              <p className="text-sm font-bold text-amber-600 mb-4">{product.tagline}</p>
            )}
            <p className="text-slate-500 font-medium leading-relaxed mb-8">
              Sourced fresh from the mandi every morning. Prices refresh daily at 5 AM —
              what you see is today's rate, locked in when you place your order.
            </p>

            {/* Pricing Mode Toggle */}
            <div className="flex bg-white rounded-full p-1 border border-slate-100 shadow-sm self-start mb-6">
              <button
                onClick={() => handleModeChange('wholesale')}
                className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${isWholesale ? 'bg-[#3d633d] text-white' : 'text-slate-500 hover:bg-slate-50'}`}
              >
                Wholesale
              </button>
              <button
                onClick={() => handleModeChange('retail')}
                className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${!isWholesale ? 'bg-[#3d633d] text-white' : 'text-slate-500 hover:bg-slate-50'}`}
              >
                Retail
              </button>
            </div>

            {/* Price */}
            <div className="flex items-end gap-3 mb-2">
              <div className="flex items-baseline gap-1">
                <span className="text-5xl font-black text-slate-900">₹{price}</span>
                <span className="text-sm font-bold text-slate-400">/kg</span>
              </div>
              {oldPrice && (
                <span className="text-lg text-slate-300 line-through font-bold mb-1.5">
                  ₹{oldPrice}
                </span>
              )}
            </div>
            <p className="text-xs font-bold text-slate-400 mb-8">
              {isWholesale ? `Minimum order quantity: ${product.moq} kg` : 'No minimum order'}
            </p>

            {/* Quantity Stepper */}
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center bg-white rounded-full border border-slate-100 shadow-sm">
                <button
                  onClick={() => setQuantity((q) => Math.max(moq, q - moq))}
                  disabled={quantity <= moq}
                  className="w-12 h-12 flex items-center justify-center text-xl font-black text-slate-600 hover:text-[#3d633d] disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                >
                  −
                </button>
                <span className="w-20 text-center text-lg font-black text-slate-900">
                  {quantity} kg
                </span>
                <button
                  onClick={() => setQuantity((q) => q + moq)}
                  className="w-12 h-12 flex items-center justify-center text-xl font-black text-slate-600 hover:text-[#3d633d] transition-colors"
                >
                  +
                </button>
              </div>
              <div>
                <p className="text-xl font-black text-slate-900">₹{price * quantity}</p>
                {savings > 0 && (
                  <p className="text-[11px] font-bold text-emerald-600">You save ₹{savings}</p>
                )}
              </div>
            </div>

            <Button
              onClick={() => addToCart({ ...product, price, moq: quantity })}
              className="w-full py-4 rounded-full text-base font-black shadow-none"
            >
              Add {quantity} kg to cart
            </Button>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div>
            <h2 className="text-2xl font-black text-slate-900 tracking-tight mb-6">
              More from <span className="text-[#3d633d]">{product.category}</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} pricingMode={pricingMode} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetail;
