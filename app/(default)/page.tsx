export const metadata = {
  title: 'Home - Appmint',
  description: 'Page description',
}

import Hero from '@/components/hero'
import Carousel from '@/components/carousel'
import Appmints from '@/components/appmints'
import Hosts from '@/components/hosts'
import Testimonials from '@/components/testimonials'
import Cta from '@/components/cta'

export default function Home() {
  return (
    <>
      <Hero />
      <Carousel />
      <Appmints />
      <Hosts />
      <Testimonials />
      <Cta />
    </>
  )
}
