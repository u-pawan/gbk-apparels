// src/App.jsx
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Story from './components/Story'
import Products from './components/Products'
import CustomTailor from './components/CustomTailor'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Story />
      <Products />
      <CustomTailor />
      <Footer />
    </>
  )
}