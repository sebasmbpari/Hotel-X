import { HeroSection } from '../components/sections/HeroSection.js'
import { FeaturesSection } from '../components/sections/FeaturesSection.js'
import { OffersPreviewSection } from '../components/sections/OffersPreviewSection.js'
import { TestimonialsSection } from '../components/sections/TestimonialsSection.js'

/**
 * Página de inicio del hotel
 * Landing principal con hero, características, ofertas y testimonios
 */
export function HomePage() {
  return `
    <div class="animate-fade-in-up">
      ${HeroSection()}
      ${FeaturesSection()}
      ${OffersPreviewSection()}
      ${TestimonialsSection()}
    </div>
  `
}

