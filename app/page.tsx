import { Navbar } from "@/components/navbar"
import { Home } from "@/components/sections/home"
import { About } from "@/components/sections/about"
import { Projects } from "@/components/sections/projects"
import { Process } from "@/components/sections/process"
import { Services } from "@/components/sections/services"
import { Contact } from "@/components/sections/contact"
import { Footer } from "@/components/sections/footer"
import { getSiteImages } from "@/lib/site-images"

export default async function HomePage() {
  const images = await getSiteImages()

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar logoUrl={images.logo} />
      <main className="flex-1">
        <Home hero={images.hero} />
        <About interior={images.interior} gallery={images.aboutGallery} />
        <Projects
          structure={images.structure}
          roomFormation={images.roomFormation}
          fitout={images.fitout}
          completion={images.completion}
        />
        <Process gallery={images.processGallery} />
        <Services flyer={images.flyer} gallery={images.servicesGallery} />
        <Contact />
      </main>
      <Footer logoUrl={images.logo} />
    </div>
  )
}
