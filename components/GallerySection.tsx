import Carousel from './Carousel'

export default function GallerySection() {
  return (
    <section className="relative min-h-screen bg-[#060010] flex items-center justify-center px-2">
      <div style={{ height: '750px', position: 'relative' }}>
        <Carousel
          baseWidth={1200}
          autoplay={true}
          autoplayDelay={4000}
          pauseOnHover={true}
          loop={true}
          round={false}
        />
      </div>
    </section>
  )
}