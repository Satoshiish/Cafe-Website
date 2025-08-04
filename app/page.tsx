import { Hero } from "@/components/hero"
import { FeaturedDeals } from "@/components/featured-deals"
import { QuickMenu } from "@/components/quick-menu"
import { LocationInfo } from "@/components/location-info"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 to-orange-50">
      <section id="hero">
        <Hero />
      </section>
      <section id="deals">
        <FeaturedDeals />
      </section>
      <section id="menu-preview">
        <QuickMenu />
      </section>
      <section id="location">
        <LocationInfo />
      </section>
    </div>
  )
}
