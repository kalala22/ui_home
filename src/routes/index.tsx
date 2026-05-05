import { createFileRoute } from '@tanstack/react-router'

import HeroSection from '#/components/HeroSection'
import BrandLogos from '#/components/BrandLogos'
import CitiesSection from '#/components/CitiesSection'
import RentalProcess from '#/components/RentalProcess'
import CoverageSection from '#/components/CoverageSection'
import PricingSection from '#/components/PricingSection'
import MemberPrice from '#/components/MemberPrice'
import CTAJoin from '#/components/CTAJoin'

export const Route = createFileRoute('/')(
  { component: HomePage }
)

function HomePage() {
  return (
    <>
      <HeroSection />
      <BrandLogos />
      <CitiesSection />
      <RentalProcess />
      <CoverageSection />
      <PricingSection />
      <MemberPrice />
      <CTAJoin />
    </>
  )
}
