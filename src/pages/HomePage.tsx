import React from 'react';
import { HeroCarousel } from '../components/Hero/HeroCarousel';
import { CategoryShowcase } from '../components/Home/CategoryShowcase';
import { FlashSaleSection } from '../components/Home/FlashSaleSection';
import {
  DiscoveryTabbedBand,
  CuratedTabbedBand,
  ThematicTabbedBand,
} from '../components/Home/TabbedCollections';
import { PromoBanners } from '../components/Home/PromoBanners';
import { AuthorsPublishersSection } from '../components/Home/AuthorsPublishersSection';
import { RecentlyViewedSection } from '../components/Home/RecentlyViewedSection';
import { NewsletterSection } from '../components/Home/NewsletterSection';

export const HomePage: React.FC = () => {
  return (
    <div>
      <HeroCarousel />
      <CategoryShowcase />
      <FlashSaleSection />
      <DiscoveryTabbedBand />
      <PromoBanners />
      <CuratedTabbedBand />
      <ThematicTabbedBand />
      <AuthorsPublishersSection />
      <RecentlyViewedSection />
      <NewsletterSection />
    </div>
  );
};
