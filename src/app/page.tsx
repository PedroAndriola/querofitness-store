import { HeroSection } from "@/components/home/HeroSection"
import { PromoStrip } from "@/components/home/PromoStrip"
import { FeaturesBanner } from "@/components/home/FeaturesBanner"
import { CategoryShowcase } from "@/components/home/CategoryShowcase"
import { BestSellersSection } from "@/components/home/BestSellersSection"
import { ObjectiveSection } from "@/components/home/ObjectiveSection"
import { BrandStorySection } from "@/components/home/BrandStorySection"
import { ReviewsSection } from "@/components/home/ReviewsSection"
import { NewsletterSection } from "@/components/home/NewsletterSection"

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <PromoStrip />
      <FeaturesBanner />
      <CategoryShowcase />
      <BestSellersSection />
      <ObjectiveSection />
      <BrandStorySection />
      <ReviewsSection />
      <NewsletterSection />
    </>
  )
}
