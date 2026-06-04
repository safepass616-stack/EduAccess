import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import HeroSection from '@/components/home/HeroSection'
import StatsBar from '@/components/home/StatsBar'
import FeaturedBursaries from '@/components/home/FeaturedBursaries'
import FeaturedCourses from '@/components/home/FeaturedCourses'
import Testimonials from '@/components/home/Testimonials'

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <StatsBar />
        <FeaturedBursaries />
        <FeaturedCourses />
        <Testimonials />
      </main>
      <Footer />
    </>
  )
}
