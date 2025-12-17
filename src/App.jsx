import React from 'react'
import "./App.css"
import kiyim1 from "./assets/rasim11.jpg"
import kiyim2 from "./assets/rasim22.jpg"
import kiyim3 from "./assets/rasim33.jpg"
import kiyim4 from "./assets/rasim44.jpg"
import kiyim5 from "./assets/rasim55.jpg"
import Card from './components/card'
import kiyim6 from "./assets/1rasim.jpg"
import kiyim7 from "./assets/2rasim.jpg"
import kiyim8 from "./assets/3rasim.jpg"
import kiyim9 from "./assets/4rasim.jpg"
import kiyim10 from "./assets/11rasim.jpg"
import kiyim11 from "./assets/22rasim.jpg"
import kiyim12 from "./assets/33rasim.jpg"
import kiyim13 from "./assets/44rasim.jpg"
import TopNavbar from './components/top_navbar/top_navbar'
const App = () => {

  const category = [
    { name: "T-Shirt", img: kiyim1 },
    { name: "Long-sleeves", img: kiyim2 },
    { name: "Sweater", img: kiyim3 },
    { name: "Hoodies", img: kiyim4 },
    { name: "Tanktop", img: kiyim5 },
  ]

  const category2 = [
    { new: true, sale: false, price: 19.95, price_all: 159.95, title: "Zone Sweatshirt", img: kiyim6 },
    { new: false, sale: true, price: 14.95, price_all: 114.95, title: "Zoo Men’s t-shirt", img: kiyim7 },
    { sale: true, price: false, price: 26, price_all: 159, title: "Toddler T-shirt", img: kiyim8 },
    { new: true, sale: true, price: 28.00, price_all: 31.00, title: "Fine Jersey Tee", img: kiyim9 },
  ]

  const category3 = [
    { new: true, sale: false, price: 26.00, price_all: 29.00, title: "Adult Quantity Tee", img: kiyim10 },
    { new: false, sale: true, price: 26.00, price_all: 29.00, title: "All-Over-Print Hoodie", img: kiyim11 },
    { sale: true, price: false, price: 26.00, price_all: 29.00, title: "AOP Cut & Sew Tee", img: kiyim12 },
    { new: true, sale: true, price: 28.00, price_all: 31.00, title: "Fine Jersey Tee", img: kiyim13 },
  ]


  return (
    <div>
      <div>
        <TopNavbar />
        <div className="container">

        </div>
      </div>
      <div className='container' >
        <div className="ota">
          {category.map((kiyim, index) => (
            <div className='card' key={index}>
              <img src={kiyim.img} alt={kiyim.name} />
              <h1 className='text'>{kiyim.name}</h1>
            </div>
          ))}
        </div>





        <div>
          <h2>New Arrivals</h2>
          <div className="wrapper">
            {category2.map((item, index) => {
              return (
                <Card key={index} item={item} index={index} />
              )
            })}
          </div>
        </div>

        <h2>Hot under $39</h2>
        <div className='ota-2'>
          {category3.map((kiyim, index) => {
            console.log('index', index);

            return (
              <div className='card-3' key={index}>
                <img src={kiyim.img} alt={kiyim.title} />
                <p className='text'>{kiyim.title}</p>
                <p>${kiyim.price}  <span> ${kiyim.price_all} </span></p>
              </div>
            )
          })}

        </div>
      </div>
    </div>
  )
}

export default App




