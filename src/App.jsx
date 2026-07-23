import Layout from "./Layout.jsx";
import Footer from "./Footer.jsx";
import Countdown from "./Countdown.jsx";
import FadeInSection from "./FadeInSection.jsx";
import ringIcon from '/src/assets/icons/ring.svg'
import resepsiIcon from '/src/assets/icons/resepsi.svg'
import preweddingHome from '/src/assets/prewedding-home.png'
import preweddingHomeDesktop from '/src/assets/prewedding-home-dekstop.png'
import photo1 from '/src/assets/gallery-mobile/photo-1.png'
import photo2 from '/src/assets/gallery-mobile/photo-2.png'
import photo3 from '/src/assets/gallery-mobile/photo-3.png'
import photo4 from '/src/assets/gallery-mobile/photo-4.png'
import photo5 from '/src/assets/gallery-mobile/photo-5.png'
import './App.css'
import StaticMap from "./staticMap.jsx";

// The ceremony start time, used by the countdown timer below.
const WEDDING_DATE = new Date('2026-12-05T08:00:00');

function App() {

  return (
      <>
        <div className="bg-cream-200">
          <Layout>
            <section
                id="main"
                className="flex lg:hidden bg-cover bg-center  w-full h-screen  items-start py-14"
                style={{ backgroundImage: `url(${preweddingHome})` }}
            >
              <div className="flex flex-col  w-full relative">
                <div className="absolute h-full w-full bg-dark-450 bg-blur-2px"></div>
                <div className="flex flex-col w-full text-white text-center h-auto  px-8 py-3.5 z-10">
                  <p className="font-habibi ">Wedding Invitation</p>
                  <h4 className="font-great-vibes text-5xl mb-4 mt-6">
                    Aung & Yu
                  </h4>
                  <p className="font-habibi ">05 December 2026</p>
                </div>
              </div>
            </section>

            <section
                id="main-dekstop"
                className="hidden lg:grid items-stretch bg-dark-450 py-14 lg:py-0 mb:pb-6 grid-flow-col grid-cols-2 gap-4 row-span-4 h-screen"
            >
              <div className="flex flex-col h-full text-white px-8 lg:px-16 pb-20 pt-28 justify-end">
                <div className="flex flex-col text-center my-auto max-w-xl mx-auto">
                  <p className="text-base lg:text-lg leading-relaxed">
                    "We've been through low..
                  </p>
                  <p className="text-base lg:text-lg leading-relaxed">
                    Been through sunshine, been through snow..
                  </p>
                  <p className="text-base lg:text-lg leading-relaxed">
                    All the colours of the weather
                  </p>
                  <p className="text-base lg:text-lg leading-relaxed">
                    We've been through high...
                  </p>
                  <p className="text-base lg:text-lg leading-relaxed">
                    Every corner of the sky...
                  </p>
                  <p className="text-base lg:text-lg leading-relaxed">
                    And still we're holding on together"
                  </p>
                  <p className="mt-4 text-sm lg:text-base">(Coldplay. All My Love)</p>
                </div>
                <div className="flex flex-col ">
                  <p className="font-habibi">Lovely Wedding,</p>
                  <h4 className="font-great-vibes text-5xl lg:text-6xl mb-4 mt-6">
                    Aung & Yu
                  </h4>
                  <div className="flex flex-col">
                    <p className="font-habibi ml-auto">05 December 2026</p>
                  </div>
                </div>
              </div>
              <div className="flex w-full relative overflow-hidden min-w-full bg-dark-450">
                <img
                    src={preweddingHomeDesktop}
                    alt="Picture of the author"
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover"
                />
              </div>
            </section>

            {/* Countdown */}
            <FadeInSection>
              <section
                  id="countdown"
                  className="bg-cream-200 flex flex-col items-center justify-center text-center py-16 lg:py-24 px-6"
              >
                <p className="font-habibi text-sage-600/80 text-sm md:text-base mb-2">
                  Counting down to
                </p>
                <h2 className="font-great-vibes text-4xl md:text-5xl text-sage-700 mb-8">
                  Our Wedding Day
                </h2>
                <Countdown weddingDate={WEDDING_DATE} />
              </section>
            </FadeInSection>

            <FadeInSection className="bg-cream-100 py-14  mb:pb-6 grid grid-flow-row gap-4 row-span-4">
          
              <div className="flex flex-col  w-full relative lg:h-full">
                <div className="flex flex-col w-full text-sage-700 text-center h-auto  px-8 py-3.5 z-10 lg:my-auto">
                  <p className="font-habibi lg:hidden">Wedding day</p>
                  <h4 className="font-great-vibes text-5xl lg:text-7xl mb-4 mt-6 text-sage-700">
                    Aung & Yu
                  </h4>
                  <p className="lg:hidden font-habibi ">05 December 2026</p>
                </div>
              </div>
              <div className="flex w-full px-8 lg:px-24 text-sage-700 font-habibi text-sm md:text-base lg:text-lg">
                <div className="flex flex-col w-1/2 text-center px-2 break-words">
                  <p>Aung Pyase Sone Oo</p>
                  <p>Law MBS</p>
                </div>
                <div className="flex flex-col w-1/2 text-center px-2 break-words ">
                  <p>Yu Lay Mon</p>
                  <p>MBA . English</p>
                </div>
              </div>
              <div className="flex flex-col mx-auto h-40 lg:h-full items-center justify-center w-full px-8 lg:px-24">
                <div className="flex flex-col md:flex-row w-full lg:max-w-3xl lg:mx-auto mt-5">
                  <div className="flex w-full my-2 h-16 lg:h-20 md:justify-center">
                    <img src={ringIcon} alt="ring" className="h-10 md:h-16 w-10 md:w-16 mr-6 my-auto"/>
                    <div className="flex flex-col text-sage-700 font-habibi justify-between h-full">
                      <p className="text-base md:text-lg lg:text-2xl">
                        Wedding Ceremony{' '}
                      </p>
                      <p className="text-xs md:text-base lg:text-base">
                        08:00 AM - 10:00 AM
                      </p>
                    </div>
                  </div>
                  <div className="flex w-full my-2 h-16 lg:h-20 md:justify-center">
                    <img
                        src={resepsiIcon}
                        alt="resepsi"
                        className="h-10 md:h-16 w-10 md:w-16  mr-6 my-auto"
                    />
                    <div className="flex flex-col text-sage-700 font-habibi justify-between h-full">
                      <p className="text-base md:text-lg lg:text-2xl">Reception </p>
                      <p className="text-xs md:text-base lg:text-base">
                        10:00 AM - Finish
                      </p>
                    </div>
                  </div>
                   
                </div>
                <div className="flex flex-col text-sage-700 font-habibi justify-between h-full">
                      <p className="hidden md:block mt-12 lg:mt-8 mx-auto text-lg lg:text-base text-sage-700 font-habibi text-center max-w-md">
                  No(19), Thukha Street, Insein, Pawkan, Yangon.
                         </p>
                    </div>
              </div>
              <div className="flex mx-auto w-full max-w-2xl px-6 lg:pb-12">
                <StaticMap />
              </div>
            </FadeInSection>
            <FadeInSection>
              <section
                  id="gallery"
                  className="bg-cream-200 pt-8 md:pt-0 lg:pt-32 pb-24 lg:pb-8 grid grid-flow-row gap-4 grid-rows-7 lg:grid-rows-5 grid-cols-2 lg:grid-cols-3 h-screen px-4 lg:px-8 mt-8 lg:mt-0"
              >
              <h1 className="col-span-2 lg:col-span-3 text-5xl font-great-vibes my-auto mx-auto text-sage-700 mt-8 lg:mt-0">
                Gallery
              </h1>
              <div className="flex row-span-3 relative overflow-x-auto h-full">
                <img
                    src={photo1}
                    alt="Picture of the author"
                    loading="lazy"
                    className="object-cover"
                />
              </div>
              <div className="flex  row-start-3 col-start-2 row-span-3 lg:row-span-5 bg-white">
                <img
                    src={photo2}
                    alt="Picture of the author"
                    width={500}
                    height={700}
                    loading="lazy"
                    className="object-cover"
                />
              </div>
              <div className="flex row-span-1 col-start-2 lg:col-start-3 row-start-2  lg:row-span-2">
                <img
                    src={photo3}
                    alt="Picture of the author"
                    width={500}
                    height={500}
                    loading="lazy"
                    className="object-cover"
                />
              </div>
              <div className="flex row-span-1 lg:row-span-3">
                <img
                    src={photo4}
                    alt="Picture of the author"
                    width={500}
                    height={500}
                    loading="lazy"
                    className="object-cover"
                />
              </div>
              <div className="flex row-span-2 lg:row-span-2 col-span-2 lg:col-span-1 w-full relative">
                <img
                    src={photo5}
                    alt="Picture of the author"
                    loading="lazy"
                    className="object-cover"
                />
              </div>
              </section>
            </FadeInSection>
          </Layout>
          <Footer />
        </div>
      </>
  )
}

export default App
