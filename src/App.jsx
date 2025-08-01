import Header from'./Components/Header/Header.jsx'
import Cards from './Components/Cards/Cards.jsx';
import Button from './Components/Button/Button.jsx';
import AnimalScroll from './Components/AnimalScroll/AnimalScroll.jsx';

import './App.css'


function App() {
  

  return (
    <>
    <main className='body'>
      
   
    <Header/>
      <div className='app'>
        <h4>20$ eGift card with $49+ on 1st order* use WELCOME</h4>
      </div>
     <Cards/>
     <div className='hero3'>
      <nav className='nav'>
      <h2>Hey Friend!</h2>
      <Button label='Sign-In'  TheButton={{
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

<div className='box'>
  <div className='Box'>
    <img src="https://static.chewy.com/lib/dft/1.22.0/illo/2025/xs/save-with-autoship-3x.png" alt="piggy" className='piggy'/>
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
          <div>
      <AnimalScroll
        data={[
          {
            title: 'Dogs',
            images: [
            "https://image.chewy.com/catalog/general/images/moe/067d4a5c-1b5e-7738-8000-fe5c60eb06d4._SY222_.jpeg","https://image.chewy.com/catalog/general/images/moe/067d4a5c-1b5e-7738-8000-fe5c60eb06d4._SY222_.jpeg 1x, https://image.chewy.com/catalog/general/images/moe/067d4a5c-1b5e-7738-8000-fe5c60eb06d4._SY444_.jpeg 2x, https://image.chewy.com/catalog/general/images/moe/067d4a5c-1b5e-7738-8000-fe5c60eb06d4._SY666_.jpeg 3x, https://image.chewy.com/catalog/general/images/moe/067d4a5c-1b5e-7738-8000-fe5c60eb06d4._SY888_.jpeg 4x, https://image.chewy.com/catalog/general/images/moe/067d4a5c-1b5e-7738-8000-fe5c60eb06d4.jpeg original",
            "https://image.chewy.com/catalog/general/images/moe/067d4a5c-39fe-7f76-8000-af23b39dcc35._SY222_.jpeg" ,"https://image.chewy.com/catalog/general/images/moe/067d4a5c-39fe-7f76-8000-af23b39dcc35._SY222_.jpeg 1x, https://image.chewy.com/catalog/general/images/moe/067d4a5c-39fe-7f76-8000-af23b39dcc35._SY444_.jpeg 2x, https://image.chewy.com/catalog/general/images/moe/067d4a5c-39fe-7f76-8000-af23b39dcc35._SY666_.jpeg 3x, https://image.chewy.com/catalog/general/images/moe/067d4a5c-39fe-7f76-8000-af23b39dcc35._SY888_.jpeg 4x, https://image.chewy.com/catalog/general/images/moe/067d4a5c-39fe-7f76-8000-af23b39dcc35.jpeg original",
             "https://image.chewy.com/is/image/category/15439-NM1-pet-parents._SY222_.jpeg","https://image.chewy.com/is/image/category/15439-NM1-pet-parents._SY222_.jpeg 1x, https://image.chewy.com/is/image/category/15439-NM1-pet-parents._SY444_.jpeg 2x, https://image.chewy.com/is/image/category/15439-NM1-pet-parents._SY666_.jpeg 3x, https://image.chewy.com/is/image/category/15439-NM1-pet-parents._SY888_.jpeg 4x, https://image.chewy.com/is/image/category/15439-NM1-pet-parents.jpeg original",
             "https://image.chewy.com/catalog/general/images/moe/067d4a5c-45b2-70b2-8000-31af11b4fbad._SY222_.jpeg", "https://image.chewy.com/catalog/general/images/moe/067d4a5c-45b2-70b2-8000-31af11b4fbad._SY222_.jpeg 1x, https://image.chewy.com/catalog/general/images/moe/067d4a5c-45b2-70b2-8000-31af11b4fbad._SY444_.jpeg 2x, https://image.chewy.com/catalog/general/images/moe/067d4a5c-45b2-70b2-8000-31af11b4fbad._SY666_.jpeg 3x, https://image.chewy.com/catalog/general/images/moe/067d4a5c-45b2-70b2-8000-31af11b4fbad._SY888_.jpeg 4x, https://image.chewy.com/catalog/general/images/moe/067d4a5c-45b2-70b2-8000-31af11b4fbad.jpeg original",
"https://image.chewy.com/catalog/general/images/moe/067d4a5b-f339-7c27-8000-eab6e5ac4b22._SY222_.jpeg" ,"https://image.chewy.com/catalog/general/images/moe/067d4a5b-f339-7c27-8000-eab6e5ac4b22._SY222_.jpeg 1x, https://image.chewy.com/catalog/general/images/moe/067d4a5b-f339-7c27-8000-eab6e5ac4b22._SY444_.jpeg 2x, https://image.chewy.com/catalog/general/images/moe/067d4a5b-f339-7c27-8000-eab6e5ac4b22._SY666_.jpeg 3x, https://image.chewy.com/catalog/general/images/moe/067d4a5b-f339-7c27-8000-eab6e5ac4b22._SY888_.jpeg 4x, https://image.chewy.com/catalog/general/images/moe/067d4a5b-f339-7c27-8000-eab6e5ac4b22.jpeg original" ,
"https://image.chewy.com/catalog/general/images/moe/067d4a5c-2f8e-7783-8000-ade53653ea1d._SY222_.jpeg" ,"https://image.chewy.com/catalog/general/images/moe/067d4a5c-2f8e-7783-8000-ade53653ea1d._SY222_.jpeg 1x, https://image.chewy.com/catalog/general/images/moe/067d4a5c-2f8e-7783-8000-ade53653ea1d._SY444_.jpeg 2x, https://image.chewy.com/catalog/general/images/moe/067d4a5c-2f8e-7783-8000-ade53653ea1d._SY666_.jpeg 3x, https://image.chewy.com/catalog/general/images/moe/067d4a5c-2f8e-7783-8000-ade53653ea1d._SY888_.jpeg 4x, https://image.chewy.com/catalog/general/images/moe/067d4a5c-2f8e-7783-8000-ade53653ea1d.jpeg original",
"https://image.chewy.com/catalog/general/images/moe/067d4a5b-e010-7841-8000-fd674fd8c123._SY222_.jpeg" ,"https://image.chewy.com/catalog/general/images/moe/067d4a5b-e010-7841-8000-fd674fd8c123._SY222_.jpeg 1x, https://image.chewy.com/catalog/general/images/moe/067d4a5b-e010-7841-8000-fd674fd8c123._SY444_.jpeg 2x, https://image.chewy.com/catalog/general/images/moe/067d4a5b-e010-7841-8000-fd674fd8c123._SY666_.jpeg 3x, https://image.chewy.com/catalog/general/images/moe/067d4a5b-e010-7841-8000-fd674fd8c123._SY888_.jpeg 4x, https://image.chewy.com/catalog/general/images/moe/067d4a5b-e010-7841-8000-fd674fd8c123.jpeg original", 
"https://image.chewy.com/catalog/general/images/moe/067d4a5c-10da-71be-8000-e5893c6fdadb._SY222_.jpeg" ,"https://image.chewy.com/catalog/general/images/moe/067d4a5c-10da-71be-8000-e5893c6fdadb._SY222_.jpeg 1x, https://image.chewy.com/catalog/general/images/moe/067d4a5c-10da-71be-8000-e5893c6fdadb._SY444_.jpeg 2x, https://image.chewy.com/catalog/general/images/moe/067d4a5c-10da-71be-8000-e5893c6fdadb._SY666_.jpeg 3x, https://image.chewy.com/catalog/general/images/moe/067d4a5c-10da-71be-8000-e5893c6fdadb._SY888_.jpeg 4x, https://image.chewy.com/catalog/general/images/moe/067d4a5c-10da-71be-8000-e5893c6fdadb.jpeg original",
"https://image.chewy.com/catalog/general/images/moe/067d4a5b-e92d-711a-8000-da0bb4e89028._SY222_.jpeg" ,"https://image.chewy.com/catalog/general/images/moe/067d4a5b-e92d-711a-8000-da0bb4e89028._SY222_.jpeg 1x, https://image.chewy.com/catalog/general/images/moe/067d4a5b-e92d-711a-8000-da0bb4e89028._SY444_.jpeg 2x, https://image.chewy.com/catalog/general/images/moe/067d4a5b-e92d-711a-8000-da0bb4e89028._SY666_.jpeg 3x, https://image.chewy.com/catalog/general/images/moe/067d4a5b-e92d-711a-8000-da0bb4e89028._SY888_.jpeg 4x, https://image.chewy.com/catalog/general/images/moe/067d4a5b-e92d-711a-8000-da0bb4e89028.jpeg original", 
"https://image.chewy.com/catalog/general/images/moe/067d4a5c-2619-7d99-8000-14e5c1f4f7b5._SY222_.jpeg" ,"https://image.chewy.com/catalog/general/images/moe/067d4a5c-2619-7d99-8000-14e5c1f4f7b5._SY222_.jpeg 1x, https://image.chewy.com/catalog/general/images/moe/067d4a5c-2619-7d99-8000-14e5c1f4f7b5._SY444_.jpeg 2x, https://image.chewy.com/catalog/general/images/moe/067d4a5c-2619-7d99-8000-14e5c1f4f7b5._SY666_.jpeg 3x, https://image.chewy.com/catalog/general/images/moe/067d4a5c-2619-7d99-8000-14e5c1f4f7b5._SY888_.jpeg 4x, https://image.chewy.com/catalog/general/images/moe/067d4a5c-2619-7d99-8000-14e5c1f4f7b5.jpeg original", 
"https://image.chewy.com/catalog/general/images/moe/067d4a5b-fe2f-7f20-8000-4ba1a826bb04._SY222_.jpeg" ,"https://image.chewy.com/catalog/general/images/moe/067d4a5b-fe2f-7f20-8000-4ba1a826bb04._SY222_.jpeg 1x, https://image.chewy.com/catalog/general/images/moe/067d4a5b-fe2f-7f20-8000-4ba1a826bb04._SY444_.jpeg 2x, https://image.chewy.com/catalog/general/images/moe/067d4a5b-fe2f-7f20-8000-4ba1a826bb04._SY666_.jpeg 3x, https://image.chewy.com/catalog/general/images/moe/067d4a5b-fe2f-7f20-8000-4ba1a826bb04._SY888_.jpeg 4x, https://image.chewy.com/catalog/general/images/moe/067d4a5b-fe2f-7f20-8000-4ba1a826bb04.jpeg original" ,
"https://image.chewy.com/catalog/general/images/moe/067d4a5c-07e9-78ad-8000-8fddc21c95c4._SY222_.jpeg" ,"https://image.chewy.com/catalog/general/images/moe/067d4a5c-07e9-78ad-8000-8fddc21c95c4._SY222_.jpeg 1x, https://image.chewy.com/catalog/general/images/moe/067d4a5c-07e9-78ad-8000-8fddc21c95c4._SY444_.jpeg 2x, https://image.chewy.com/catalog/general/images/moe/067d4a5c-07e9-78ad-8000-8fddc21c95c4._SY666_.jpeg 3x, https://image.chewy.com/catalog/general/images/moe/067d4a5c-07e9-78ad-8000-8fddc21c95c4._SY888_.jpeg 4x, https://image.chewy.com/catalog/general/images/moe/067d4a5c-07e9-78ad-8000-8fddc21c95c4.jpeg original",







              
              // ...12
            ],
          },
          // {
          //   title: 'Cats',
          //   // images: [
          //     // 'cat-link-1',
          //     // 'cat-link-2',
          //     // ...12
          //   ],
          // },
          // More animals here
        ]}
      />
    </div>
 

  

 </main>
    
    </>
  );
}

export default App
