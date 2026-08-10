import { useState } from 'react'


function Home() {
  const [isContactOpen, setIsContactOpen] = useState(false)

  return (
    <main>
      <section className="hero">
        <div className="hero-text">
          <p className="small-title">SECOND HAND, FIRST CHOICE.</p>

          <h1>
            STYLE KEREN<br />
            <span>GAK HARUS MAHAL.</span>
          </h1>

          <p className="description">
            Temukan pakaian thrift pilihan dengan karakter
            dan style yang berbeda.
          </p>
        </div>

        <div className="hero-image">
          <div className="logo-placeholder">
            LOGO<br />
            H.A.F.A. CO.
          </div>
        </div>
      </section>

      <section className="featured">
        <div className="featured-header">
          <div>
            <p className="section-label">H.A.F.A. CO.</p>
            <h2>Featured Design</h2>
          </div>

          <p className="featured-number">01</p>
        </div>

        <div className="featured-content">
          <div className="featured-image">
            <span>DESIGN<br />PREVIEW</span>
          </div>

          <div className="featured-info">
            <p className="featured-category">T-SHIRT</p>
            <h3>Vintage Statement Tee</h3>

            <p className="featured-description">
              Sebuah desain yang menggabungkan karakter
              vintage dengan gaya streetwear. Bagian ini
              nantinya akan berisi cerita, karakter, material,
              dan detail dari pakaian yang ditampilkan.
            </p>

            <div className="featured-details">
              <div>
                <span>Style</span>
                <strong>Vintage</strong>
              </div>
              <div>
                <span>Condition</span>
                <strong>Good</strong>
              </div>
              <div>
                <span>Size</span>
                <strong>L</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="philosophy philosophy-design">
        <div className="philosophy-number">02</div>

        <div className="philosophy-content">
          <p className="section-label">THE IDEA</p>
          <h2>Design<br />Philosophy</h2>

          <p className="philosophy-text">
            Setiap desain memiliki karakter.
            Bukan hanya tentang bagaimana sebuah pakaian
            terlihat, tetapi tentang cerita, detail, dan
            perasaan yang dibawanya.
          </p>

          <p className="philosophy-quote">
            &quot;Wear the story, not just the clothes.&quot;
          </p>
        </div>
      </section>

      <section className="philosophy philosophy-apoman">
        <div className="philosophy-content">
          <p className="section-label">ABOUT H.A.F.A.</p>
          <h2>Our<br />Philosophy</h2>

          <p className="philosophy-text">
            H.A.F.A. CO. percaya bahwa pakaian tidak harus
            baru untuk memiliki nilai. Setiap pakaian memiliki
            sejarah, karakter, dan kesempatan untuk kembali
            menjadi bagian dari cerita seseorang.
          </p>

          <p className="philosophy-quote">
            &quot;Second Hand, First Choice.&quot;
          </p>
        </div>

        <div className="philosophy-statement">
          <span>H.A.F.A.</span>
          <span>CO.</span>
        </div>
      </section>

      
    </main>
  )
}

export default Home
