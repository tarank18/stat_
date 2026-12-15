import React, { useState } from 'react';
import { CollectionMoodId, FilterCategory, Product } from './data/products';
import { AnnouncementBar } from './components/AnnouncementBar';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { BrandIntroSection } from './components/BrandIntroSection';
import { ProductCatalogue } from './components/ProductCatalogue';
import { FeaturedCollections } from './components/FeaturedCollections';
import { LifestyleSection } from './components/LifestyleSection';
import { BrandStorySection } from './components/BrandStorySection';
import { InstagramGallery } from './components/InstagramGallery';
import { ContactFooter } from './components/ContactFooter';
import { ProductDetailModal } from './components/ProductDetailModal';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

export default function App() {
  const [activeCategory, setActiveCategory] = useState<FilterCategory>('ALL');
  const [activeCollection, setActiveCollection] = useState<CollectionMoodId | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const scrollToShop = () => {
    const shopEl = document.getElementById('shop');
    if (shopEl) {
      shopEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleExploreCollection = (collectionId: CollectionMoodId) => {
    setActiveCollection(collectionId);
    setActiveCategory('ALL');
    scrollToShop();
  };

  const handleSelectCategoryFromFooter = (category: FilterCategory) => {
    setActiveCollection(null);
    setActiveCategory(category);
    scrollToShop();
  };

  return (
    <div className="min-h-screen bg-white text-[#383344]">
      <AnnouncementBar />
      <Navbar />

      <main>
        <HeroSection />
        <BrandIntroSection />
        <ProductCatalogue
          activeCategory={activeCategory}
          activeCollection={activeCollection}
          onSelectCategory={setActiveCategory}
          onClearCollection={() => setActiveCollection(null)}
          onViewProductDetails={setSelectedProduct}
        />
        <FeaturedCollections onExploreCollection={handleExploreCollection} />
        <LifestyleSection />
        <BrandStorySection />
        <InstagramGallery />
      </main>

      <ContactFooter onSelectCategoryFromFooter={handleSelectCategoryFromFooter} />

      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onSelectProduct={setSelectedProduct}
      />

      <FloatingWhatsApp />
    </div>
  );
}
