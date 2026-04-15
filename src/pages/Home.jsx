import React from 'react'
import './Styles/Home.css'
import Nav from '../components/layout/Nav'
import Footer from '../components/layout/Footer'
function Home() {
  return (
    <>
    <Nav/>
    <div className='home'>
      <div className="couch-div">
        <div className="over-flow-texts">
            <h3>EXCLUSIVE ENTRY</h3>
            <h1>The Nocturne Series has arrived</h1>
            <p>Our darkest collection yet. Deep charcoals, midnight blues, and raw iron textures exploring the aesthetics of shadow.</p>
            <button className='get-started'>Get Started</button>
        </div>
        <img src='https://lh3.googleusercontent.com/aida-public/AB6AXuDu_ddfm9wAKliQmCqC37JTjfNGYO86TH-3pHMyxImOwhXxzpMIZwSJzgph0N7WdJSltoFPaYSDn4QU2VDxCSj_SAXwe0GMjfXQ2krC78Ox1w_eMLAuvWdZ57pmH_B0Is4FRp8LuWmDenFzjH5bOP8lkvFhKsm-237KKsxtsNQEA0qiSkN59NPaQGDz5XEDNsAjlpFlQKLxE53yRO7ITOoaoXuPx1lGrDgilhNdE6fUuIZ3w2TY8qlmDqxCMctuWDR5C5_NpO3AwL0' alt="" />
      </div>
    </div>
    <Footer/>
    </>
    
  )
}

export default Home