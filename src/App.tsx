import { useState } from 'react';
import {
  PORTFOLIO_VIDEOS,
  PortfolioVideo,
  VideoFormat,
} from './data/portfolioData';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { MarqueeStrip } from './components/MarqueeStrip';
import { ServicesSection } from './components/ServicesSection';
import { SelectedWorkSection } from './components/SelectedWorkSection';
import { ProcessSection } from './components/ProcessSection';
import { PricingSection } from './components/PricingSection';
import { FinalCtaAndFooter } from './components/FinalCtaAndFooter';
import { StylusScrollEffect } from './components/StylusScrollEffect';
import { BookingModal } from './components/BookingModal';
import { VideoLightboxModal } from './components/VideoLightboxModal';
import { PreviewOwnVideoModal } from './components/PreviewOwnVideoModal';

export default function App() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingContext, setBookingContext] = useState<string | undefined>(undefined);

  const [portfolioVideos, setPortfolioVideos] =
    useState<PortfolioVideo[]>(PORTFOLIO_VIDEOS);
  const [activePortfolioTab, setActivePortfolioTab] =
    useState<VideoFormat>('short');
  const [activeVideo, setActiveVideo] = useState<PortfolioVideo | null>(null);
  const [previewTesterOpen, setPreviewTesterOpen] = useState(false);

  const handleOpenBooking = (sourcePlan?: string) => {
    setBookingContext(sourcePlan);
    setBookingOpen(true);
  };

  const handleAddCustomVideo = (video: PortfolioVideo, playImmediately: boolean) => {
    setPortfolioVideos((prev) => [video, ...prev]);
    setActivePortfolioTab(video.format);
    if (playImmediately) {
      setActiveVideo(video);
    }
  };

  return (
    <div className="min-h-screen w-full bg-white text-[#111111] overflow-x-hidden relative">
      {/* Sticky Minimal Pure White Navigation Bar */}
      <Navbar onOpenBooking={handleOpenBooking} />

      {/* Dynamic Precision Stylus Scroll Effect & Ink Trail */}
      <StylusScrollEffect />

      {/* Main Content Flow */}
      <main>
        {/* 2-Column Split Vibrant Orange Hero + Animated Laptop & Keyboard Audience */}
        <HeroSection onOpenBooking={handleOpenBooking} />

        {/* Full-Width Neon Lime Green Infinite Marquee Strip */}
        <MarqueeStrip />

        {/* 4-Column Bento Services Grid */}
        <ServicesSection />

        {/* Upgraded Interactive Dual-Aspect Video Portfolio Showcase + Raw vs. Dromics Slider */}
        <SelectedWorkSection
          videos={portfolioVideos}
          activeTab={activePortfolioTab}
          onChangeTab={setActivePortfolioTab}
          onSelectVideo={setActiveVideo}
          onOpenPreviewTester={() => setPreviewTesterOpen(true)}
        />

        {/* 3-Step Clean Horizontal Process Flow */}
        <ProcessSection />

        {/* 3-Tier Pricing Retainers with Monthly / Quarterly Toggle */}
        <PricingSection onSelectPlan={handleOpenBooking} />

        {/* Final Orange CTA Banner & Minimalist White Footer */}
        <FinalCtaAndFooter onOpenBooking={handleOpenBooking} />
      </main>

      {/* Interactive Strategy Call Booking Modal */}
      <BookingModal
        isOpen={bookingOpen}
        initialPlan={bookingContext}
        onClose={() => setBookingOpen(false)}
      />

      {/* Interactive Video Lightbox Player (YouTube / Vimeo / Direct MP4) */}
      <VideoLightboxModal
        video={activeVideo}
        onClose={() => setActiveVideo(null)}
        onBookSimilar={handleOpenBooking}
      />

      {/* Browser Live Video Tester ("Preview Own Video") */}
      <PreviewOwnVideoModal
        isOpen={previewTesterOpen}
        onClose={() => setPreviewTesterOpen(false)}
        onAddAndPlay={handleAddCustomVideo}
      />
    </div>
  );
}
