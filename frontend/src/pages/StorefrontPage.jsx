import React, { useState, useMemo } from 'react';
import {
  Sparkles,
  ArrowUpDown,
  Clock,
  ShieldCheck,
  Plane,
  Leaf,
  ChevronRight
} from 'lucide-react';
import { NaturesBasketHeader } from '../components/layout/NaturesBasketHeader';
import { CategoryNavBar } from '../components/layout/CategoryNavBar';
import { HeroBannerCarousel } from '../components/storefront/HeroBannerCarousel';
import { CategoryStoryCircles } from '../components/storefront/CategoryStoryCircles';
import { ProductCard } from '../components/storefront/ProductCard';
import { ProductQuickViewModal } from '../components/storefront/ProductQuickViewModal';
import { CartDrawer } from '../components/storefront/CartDrawer';
import { RecipeInspirationSection } from '../components/storefront/RecipeInspirationSection';
import { NaturesBasketFooter } from '../components/layout/NaturesBasketFooter';
import { GROCERY_PRODUCTS, CATEGORIES } from '../data/groceryData';

export const StorefrontPage = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [dietaryFilter, setDietaryFilter] = useState('all'); // all, veg, nonveg, organic
  const [sortBy, setSortBy] = useState('popular'); // popular, price-low, price-high, rating

  // Filtered and Sorted Products
  const filteredProducts = useMemo(() => {
    return GROCERY_PRODUCTS.filter((product) => {
      // Category Filter
      if (activeCategory !== 'all' && product.category !== activeCategory) {
        return false;
      }
      // Search Filter
      if (searchTerm.trim()) {
        const query = searchTerm.toLowerCase();
        const matchName = product.name.toLowerCase().includes(query);
        const matchBrand = product.brand.toLowerCase().includes(query);
        const matchOrigin = product.origin.toLowerCase().includes(query);
        const matchDesc = product.desc.toLowerCase().includes(query);
        if (!matchName && !matchBrand && !matchOrigin && !matchDesc) return false;
      }
      // Dietary Filter
      if (dietaryFilter === 'veg' && !product.isVeg) return false;
      if (dietaryFilter === 'nonveg' && product.isVeg) return false;
      if (dietaryFilter === 'organic' && !(product.tag && product.tag.includes('ORGANIC'))) return false;

      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      return b.reviewsCount - a.reviewsCount; // popular default
    });
  }, [activeCategory, searchTerm, dietaryFilter, sortBy]);

  // Department-specific slices for homepage showcase when 'all' is selected
  const indianStaplesItems = useMemo(
    () => GROCERY_PRODUCTS.filter((p) => p.category === 'indian_staples'),
    []
  );
  const gheeOilItems = useMemo(
    () => GROCERY_PRODUCTS.filter((p) => p.category === 'ghee_oils'),
    []
  );
  const spicesItems = useMemo(
    () => GROCERY_PRODUCTS.filter((p) => p.category === 'spices_dryfruits'),
    []
  );
  const produceItems = useMemo(
    () => GROCERY_PRODUCTS.filter((p) => p.category === 'produce'),
    []
  );
  const dairyItems = useMemo(
    () => GROCERY_PRODUCTS.filter((p) => p.category === 'dairy'),
    []
  );
  const indulgenceItems = useMemo(
    () => GROCERY_PRODUCTS.filter((p) => p.category === 'indulgence'),
    []
  );
  const globalItems = useMemo(
    () => GROCERY_PRODUCTS.filter((p) => p.category === 'global'),
    []
  );
  const trendingItems = useMemo(
    () => GROCERY_PRODUCTS.slice(0, 8),
    []
  );

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* ZWAT Header */}
      <NaturesBasketHeader
        searchTerm={searchTerm}
        onSearchChange={(val) => setSearchTerm(val)}
      />

      {/* Category Bar */}
      <CategoryNavBar
        activeCategory={activeCategory}
        onSelectCategory={(catId) => {
          setActiveCategory(catId);
          setSearchTerm('');
        }}
      />

      {/* Main Content Body */}
      <main style={{ flex: 1 }}>
        {/* If no search term and 'all' selected, render hero & showcases */}
        {!searchTerm && activeCategory === 'all' ? (
          <>
            {/* Hero Carousel */}
            <HeroBannerCarousel
              onSelectCategory={(catId) => setActiveCategory(catId)}
            />

            {/* Story Category Circles */}
            <CategoryStoryCircles
              activeCategory={activeCategory}
              onSelectCategory={(catId) => setActiveCategory(catId)}
            />

            {/* Promotional Trust Strip */}
            <div className="nb-trust-strip">
              <div className="nb-trust-grid">
                <div className="nb-trust-item">
                  <div className="nb-trust-icon">
                    <Clock size={22} />
                  </div>
                  <div>
                    <div className="nb-trust-title">⚡ Express 2-Hr Delivery</div>
                    <div className="nb-trust-sub">Direct to your doorstep in insulated coolers</div>
                  </div>
                </div>

                <div className="nb-trust-item">
                  <div className="nb-trust-icon">
                    <Leaf size={22} />
                  </div>
                  <div>
                    <div className="nb-trust-title">100% Certified Organic</div>
                    <div className="nb-trust-sub">Unpolished grains & farm direct harvests</div>
                  </div>
                </div>

                <div className="nb-trust-item">
                  <div className="nb-trust-icon">
                    <Plane size={22} />
                  </div>
                  <div>
                    <div className="nb-trust-title">Vedic Purity & Imports</div>
                    <div className="nb-trust-sub">Bilona A2 Ghee, Kesar & World Cheeses</div>
                  </div>
                </div>

                <div className="nb-trust-item">
                  <div className="nb-trust-icon">
                    <ShieldCheck size={22} />
                  </div>
                  <div>
                    <div className="nb-trust-title">100% Quality Guarantee</div>
                    <div className="nb-trust-sub">No-questions-asked instant replacement</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Section 1: Trending In Your Neighbourhood */}
            <section className="nb-section-wrap">
              <div className="nb-section-head">
                <div className="nb-section-title-wrap">
                  <span className="nb-section-kicker">COMMUNITY FAVORITES</span>
                  <h2 className="nb-section-title">Trending In Your Neighbourhood</h2>
                  <p className="nb-section-desc">
                    Most loved daily groceries, basmati staples, and gourmet picks ordered today
                  </p>
                </div>
                <button
                  type="button"
                  className="nb-view-all-btn"
                  onClick={() => setActiveCategory('indian_staples')}
                >
                  <span>Explore All</span>
                  <ChevronRight size={16} />
                </button>
              </div>

              <div className="nb-product-grid">
                {trendingItems.map((prod) => (
                  <ProductCard key={prod.id} product={prod} />
                ))}
              </div>
            </section>

            {/* Section 2: Indian Dals, Basmati & Chakki Atta */}
            <section className="nb-section-wrap" id="indian-staples">
              <div className="nb-section-head">
                <div className="nb-section-title-wrap">
                  <span className="nb-section-kicker">DAILY INDIAN ESSENTIALS</span>
                  <h2 className="nb-section-title">Indian Dals, Aged Basmati & Chakki Atta</h2>
                  <p className="nb-section-desc">
                    Unpolished high-protein pulses, MP Sharbati wheat flour, aged Himalayan basmati & sprouted millets
                  </p>
                </div>
                <button
                  type="button"
                  className="nb-view-all-btn"
                  onClick={() => setActiveCategory('indian_staples')}
                >
                  <span>View All Staples</span>
                  <ChevronRight size={16} />
                </button>
              </div>

              <div className="nb-product-grid">
                {indianStaplesItems.slice(0, 8).map((prod) => (
                  <ProductCard key={prod.id} product={prod} />
                ))}
              </div>
            </section>

            {/* Section 3: Pure Vedic A2 Ghee & Wood-Pressed Oils */}
            <section className="nb-section-wrap" id="ghee-oils">
              <div className="nb-section-head">
                <div className="nb-section-title-wrap">
                  <span className="nb-section-kicker">COLD PRESSED & VEDIC PURITY</span>
                  <h2 className="nb-section-title">A2 Bilona Cow Ghee & Wood-Pressed Oils</h2>
                  <p className="nb-section-desc">
                    Curd-churned Gir Cow A2 ghee, wood-pressed Kachi Ghani mustard, groundnut, and black sesame til oils
                  </p>
                </div>
                <button
                  type="button"
                  className="nb-view-all-btn"
                  onClick={() => setActiveCategory('ghee_oils')}
                >
                  <span>View All Ghee & Oils</span>
                  <ChevronRight size={16} />
                </button>
              </div>

              <div className="nb-product-grid">
                {gheeOilItems.map((prod) => (
                  <ProductCard key={prod.id} product={prod} />
                ))}
              </div>
            </section>

            {/* Recipe Masterclass Section */}
            <RecipeInspirationSection />

            {/* Section 4: Royal Spices, Kashmiri Saffron & Dry Fruits */}
            <section className="nb-section-wrap" id="spices-dryfruits">
              <div className="nb-section-head">
                <div className="nb-section-title-wrap">
                  <span className="nb-section-kicker">SPICE ROUTE OF INDIA</span>
                  <h2 className="nb-section-title">Royal Spices, Saffron & Kashmiri Dry Fruits</h2>
                  <p className="nb-section-desc">
                    GI-tagged Kashmiri Mongra saffron, high-curcumin Salem haldi, Malabar Tellicherry pepper, and Mamra almonds
                  </p>
                </div>
                <button
                  type="button"
                  className="nb-view-all-btn"
                  onClick={() => setActiveCategory('spices_dryfruits')}
                >
                  <span>View All Spices</span>
                  <ChevronRight size={16} />
                </button>
              </div>

              <div className="nb-product-grid">
                {spicesItems.slice(0, 8).map((prod) => (
                  <ProductCard key={prod.id} product={prod} />
                ))}
              </div>
            </section>

            {/* Section 5: Fresh Produce & Hydroponics */}
            <section className="nb-section-wrap" id="produce">
              <div className="nb-section-head">
                <div className="nb-section-title-wrap">
                  <span className="nb-section-kicker">FARM & ORCHARD HARVEST</span>
                  <h2 className="nb-section-title">Fresh from the Farm & Organics</h2>
                  <p className="nb-section-desc">
                    Imported Hass avocados, sweet hydroponic blueberries, washed baby palak & vine tomatoes
                  </p>
                </div>
                <button
                  type="button"
                  className="nb-view-all-btn"
                  onClick={() => setActiveCategory('produce')}
                >
                  <span>View All Produce</span>
                  <ChevronRight size={16} />
                </button>
              </div>

              <div className="nb-product-grid">
                {produceItems.map((prod) => (
                  <ProductCard key={prod.id} product={prod} />
                ))}
              </div>
            </section>

            {/* Section 6: Dairy, Fresh Malai Paneer & Cheese */}
            <section className="nb-section-wrap" id="dairy">
              <div className="nb-section-head">
                <div className="nb-section-title-wrap">
                  <span className="nb-section-kicker">FARM & CREAMERY</span>
                  <h2 className="nb-section-title">Fresh Malai Paneer, Dahi & World Cheeses</h2>
                  <p className="nb-section-desc">
                    Soft vacuum-packed malai paneer, thick buffalo dahi, artisanal Italian burrata & Dutch Gouda
                  </p>
                </div>
                <button
                  type="button"
                  className="nb-view-all-btn"
                  onClick={() => setActiveCategory('dairy')}
                >
                  <span>View All Dairy</span>
                  <ChevronRight size={16} />
                </button>
              </div>

              <div className="nb-product-grid">
                {dairyItems.map((prod) => (
                  <ProductCard key={prod.id} product={prod} />
                ))}
              </div>
            </section>

            {/* Section 7: Sweets & Indulgence Bar */}
            <section className="nb-section-wrap" id="indulgence">
              <div className="nb-section-head">
                <div className="nb-section-title-wrap">
                  <span className="nb-section-kicker">MITHAI & CONFECTIONERY</span>
                  <h2 className="nb-section-title">Royal Mithai, Roasted Makhana & Chocolatier</h2>
                  <p className="nb-section-desc">
                    Silver vark Kaju Katli, peri-peri foxnuts, chemical-free Kolhapuri jaggery & Swiss dark chocolate
                  </p>
                </div>
                <button
                  type="button"
                  className="nb-view-all-btn"
                  onClick={() => setActiveCategory('indulgence')}
                >
                  <span>View All Sweets</span>
                  <ChevronRight size={16} />
                </button>
              </div>

              <div className="nb-product-grid">
                {indulgenceItems.map((prod) => (
                  <ProductCard key={prod.id} product={prod} />
                ))}
              </div>
            </section>

            {/* Section 8: The Global Pantry */}
            <section className="nb-section-wrap" id="global">
              <div className="nb-section-head">
                <div className="nb-section-title-wrap">
                  <span className="nb-section-kicker">AUTHENTIC WORLD INGREDIENTS</span>
                  <h2 className="nb-section-title">The Global Gourmet Pantry</h2>
                  <p className="nb-section-desc">
                    Italian bronze-drawn pasta, Urbani white truffle oil, and international kitchen favorites
                  </p>
                </div>
                <button
                  type="button"
                  className="nb-view-all-btn"
                  onClick={() => setActiveCategory('global')}
                >
                  <span>View All Global</span>
                  <ChevronRight size={16} />
                </button>
              </div>

              <div className="nb-product-grid">
                {globalItems.map((prod) => (
                  <ProductCard key={prod.id} product={prod} />
                ))}
              </div>
            </section>
          </>
        ) : (
          /* Filtered Department / Search Results View */
          <div className="nb-section-wrap" style={{ marginTop: '2rem' }}>
            {/* Filter Header */}
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '1rem',
                marginBottom: '2rem',
                background: '#ffffff',
                padding: '1.25rem 1.5rem',
                borderRadius: 'var(--radius-lg)',
                border: '1px solid var(--nb-border)',
                boxShadow: 'var(--nb-shadow-xs)',
              }}
            >
              <div>
                <h1
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '1.85rem',
                    color: 'var(--nb-emerald-dark)',
                    lineHeight: 1.2,
                  }}
                >
                  {searchTerm
                    ? `Search Results for "${searchTerm}"`
                    : CATEGORIES.find((c) => c.id === activeCategory)?.name || 'Gourmet Selection'}
                </h1>
                <p style={{ fontSize: '0.85rem', color: 'var(--nb-text-muted)', marginTop: '0.25rem' }}>
                  Showing {filteredProducts.length} premium grocery items
                </p>
              </div>

              {/* Filter & Sort Controls */}
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.75rem' }}>
                {/* Dietary Filter Pills */}
                <div style={{ display: 'flex', gap: '0.4rem' }}>
                  <button
                    type="button"
                    style={{
                      padding: '0.4rem 0.85rem',
                      borderRadius: 'var(--radius-full)',
                      fontSize: '0.78rem',
                      fontWeight: 700,
                      background: dietaryFilter === 'all' ? 'var(--nb-emerald)' : 'var(--nb-emerald-light)',
                      color: dietaryFilter === 'all' ? '#ffffff' : 'var(--nb-emerald)',
                      transition: 'var(--tr-fast)',
                    }}
                    onClick={() => setDietaryFilter('all')}
                  >
                    All
                  </button>

                  <button
                    type="button"
                    style={{
                      padding: '0.4rem 0.85rem',
                      borderRadius: 'var(--radius-full)',
                      fontSize: '0.78rem',
                      fontWeight: 700,
                      background: dietaryFilter === 'veg' ? 'var(--nb-veg)' : '#e8f5e9',
                      color: dietaryFilter === 'veg' ? '#ffffff' : 'var(--nb-veg)',
                      transition: 'var(--tr-fast)',
                    }}
                    onClick={() => setDietaryFilter('veg')}
                  >
                    🌱 Pure Veg
                  </button>

                  <button
                    type="button"
                    style={{
                      padding: '0.4rem 0.85rem',
                      borderRadius: 'var(--radius-full)',
                      fontSize: '0.78rem',
                      fontWeight: 700,
                      background: dietaryFilter === 'organic' ? '#2e7d32' : '#edf7ed',
                      color: dietaryFilter === 'organic' ? '#ffffff' : '#2e7d32',
                      transition: 'var(--tr-fast)',
                    }}
                    onClick={() => setDietaryFilter('organic')}
                  >
                    🌿 Organic Only
                  </button>
                </div>

                {/* Sort Dropdown */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <ArrowUpDown size={15} color="var(--nb-text-muted)" />
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    style={{
                      padding: '0.45rem 0.85rem',
                      borderRadius: 'var(--radius-md)',
                      border: '1.5px solid var(--nb-border)',
                      fontFamily: 'var(--font-sans)',
                      fontSize: '0.82rem',
                      fontWeight: 600,
                      color: 'var(--nb-text-dark)',
                      background: '#ffffff',
                      outline: 'none',
                    }}
                  >
                    <option value="popular">Most Popular</option>
                    <option value="rating">Highest Rated</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Products Grid */}
            {filteredProducts.length === 0 ? (
              <div
                style={{
                  textAlign: 'center',
                  padding: '4rem 2rem',
                  background: '#ffffff',
                  borderRadius: 'var(--radius-xl)',
                  border: '1px solid var(--nb-border)',
                }}
              >
                <div
                  style={{
                    width: '64px',
                    height: '64px',
                    borderRadius: '50%',
                    background: 'var(--nb-emerald-light)',
                    color: 'var(--nb-emerald)',
                    margin: '0 auto 1rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Sparkles size={30} />
                </div>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.4rem', color: 'var(--nb-emerald-dark)' }}>
                  No Products Found
                </h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--nb-text-muted)', margin: '0.5rem 0 1.5rem' }}>
                  We couldn't find items matching your criteria. Try adjusting your search or filters.
                </p>
                <button
                  type="button"
                  className="nb-hero-cta"
                  onClick={() => {
                    setSearchTerm('');
                    setActiveCategory('all');
                    setDietaryFilter('all');
                  }}
                >
                  Clear All Filters
                </button>
              </div>
            ) : (
              <div className="nb-product-grid">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        )}
      </main>

      {/* Global Modals & Drawers */}
      <ProductQuickViewModal />
      <CartDrawer />

      {/* ZWAT Footer */}
      <NaturesBasketFooter />
    </div>
  );
};
