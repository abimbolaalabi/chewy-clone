import Header from './Components/Header/Header.jsx'
import Cards from './Components/Cards/Cards.jsx';
import Button from './Components/Button/Button.jsx';
import Card1 from './Components/Cards/Card1.jsx';
import Card2 from './Components/Cards/Card2.jsx';
import items from "./Components/Array.jsx"
import Section from './Components/Section/Section.jsx';
import SectionProduct from './Components/SectionProduct/SectionProduct.jsx';
import Cards3 from "./Components/Cards3/Cards3.jsx"
import LastSection from "./Components/LastSection/LastSection.jsx"
import FinalSec from "./Components/FinalSec/FinalSec.jsx"
import Footer from "./Components/Footer/Footer.jsx"
import './App.css'



function App() {
  const animals = [
    {
      id: 1,
      src: "card/Dog1.avif",
      text: "Dog"
    },
    {
      id: 2,
      src: "card/cat.avif",
      text: "Cat"
    },
    {
      id: 3,
      src: "card/pet_parent.avif",
      text: "Pet Parent"
    },
    {
      id: 4,
      src: "card/horse.avif",
      text: "Horse"
    },
    {
      id: 5,
      src: "card/bird.avif",
      text: "Wild Bird"
    },
    {
      id: 6,
      src: "card/hen.avif",
      text: "Chicken"
    },
    {
      id: 7,
      src: "card/wildcat.avif",
      text: "WildLife"
    }
  ]


  return (
    <>
      <main className='body'>


        <Header />
        <div className='app'>
          <h4>20$ eGift card with $49+ on 1st order* use WELCOME</h4>
        </div>
        <Cards />
        <div className='hero3'>
          <nav className='nav'>
            <h2>Hey Friend!</h2>
            <Button label='Sign-In' TheButton={{
              backgroundColor: '#1c49c2',
              color: 'white',
              fontSize: '18px',
              padding: '12px 24px',
              border: '0px',
              borderRadius: '40px',
              cursor: 'pointer',
            }}
            />
          </nav>
          <div>


          </div>
          <div className='box'>
            <div className='Box'>
              <img src="https://static.chewy.com/lib/dft/1.22.0/illo/2025/xs/save-with-autoship-3x.png" alt="piggy" className='piggy' />
              <div>
                <h6>Save 35% on first order</h6>
                <p className='p'>set up an Autoship</p>
              </div>
            </div>
            <div className='Box'>
              <img src="https://static.chewy.com/lib/dft/1.22.0/illo/2025/xs/easy-refills-3x.png" alt="pics" className='piggy'></img>
              <div>
                <h6>Save 20% on first pharmacy order</h6>
                <p className='p'>Fill a prescription</p>
              </div>
            </div>
          </div>
        </div>
        <div class="cardWrapper">
          <div class="cardTitle">
            <p>Explore popular categories</p>
          </div>
          <div class="card">
            {animals.map((animal) => (<Card1 key={animal.id} src={animal.src} text={animal.text} />))}
          </div>
        </div>
        <div class="secondClassWrapper" >
          <div class="secondCardTitle">
            <p>Explore popular categories</p>
          </div>
          <div class="secondCard">
            {items.map((item) => (<Card2 key={item.id} src={item.src} text={item.text} />))}
          </div>
        </div>
        <div class="sec">
          <Section />
        </div>
        <div>
          <SectionProduct />
        </div>
       
        <Cards3 />

        <LastSection />

        <FinalSec />

        <Footer/>


      </main>

    </>
  );
}

export default App
