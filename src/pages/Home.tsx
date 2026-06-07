import HeroSection from "../components/HeroSection";
import FeaturedProduct from "../components/FeaturedProduct";
import ProductGallery from "../components/ProductGallery";
import ThreeDViewer from "../components/ThreeDViewer";
import WhyGlobale from "../components/WhyGlobale";
import ReviewsSection from "../components/Reviews";
import Newsletter from "../components/Newsletter";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <FeaturedProduct />
      <ProductGallery />
      <ThreeDViewer />
      <WhyGlobale />
      <ReviewsSection />
      <Newsletter />
    </main>
  );
}
