import Nav from './components/Nav'
import Hero from './components/Hero'
import Syllabus from './components/Syllabus'
import Mentors from './components/Mentors'
import Pricing from './components/Pricing'
import Faq from './components/Faq'
import Apply from './components/Apply'

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Syllabus />
        <Mentors />
        <Pricing />
        <Faq />
      </main>
      <Apply />
    </>
  )
}
