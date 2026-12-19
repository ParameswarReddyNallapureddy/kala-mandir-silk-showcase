import { StoreProvider } from './context/StoreContext';
import { SilkRevealOverlay } from './components/SilkRevealOverlay';
import { HeroSection } from './components/HeroSection';
import { SixMoodsSection } from './components/SixMoodsSection';
import { TryTheLookSection } from './components/TryTheLookSection';
import { PickASilkSection } from './components/PickASilkSection';
import { TheRackSection } from './components/TheRackSection';
import { MuseFilmSection } from './components/MuseFilmSection';
import { MuseReelsSection } from './components/MuseReelsSection';
import { BridalCollectionSection } from './components/BridalCollectionSection';
import { HeritageFooter } from './components/HeritageFooter';
import { StoreDrawers } from './components/StoreDrawers';

export function App() {
  return (
    <StoreProvider>
      <div className="min-h-screen bg-white text-[#171210]">
        <SilkRevealOverlay />
        <HeroSection />
        <main>
          <SixMoodsSection />
          <TryTheLookSection />
          <PickASilkSection />
          <TheRackSection />
          <MuseFilmSection />
          <MuseReelsSection />
          <BridalCollectionSection />
        </main>
        <HeritageFooter />
        <StoreDrawers />
      </div>
    </StoreProvider>
  );
}

export default App;
