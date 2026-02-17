import {
  Header,
  Hero,
  Features,
  MoreInformation,
  Testimonials,
} from './components'

function App() {
  return(
    <main className='w-93.75 m-auto'>

      <section className='bg-Navy-850 p-6 h-105 relative'>
        <Header />
        <img 
          src="/images/illustration-intro.png" 
          alt="intro ilustartion" 
          className='relative z-10 mt-12'
        />

        <img
          className='absolute bottom-0 left-0'
          src="/images/bg-curvy-mobile.svg"
          alt="bg curvy mobile"
        />
      </section>

      <section className='bg-Navy-900 p-6'>

      </section>
        <Hero />
        <Features />
        <MoreInformation />
        <Testimonials />
    </main>
  )
}

export default App