import { ThemeProvider } from 'styled-components';
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Slider from './Components/Slider';
import Global_Styles from './Global_Styles';
import Navbor from './Components/Navbor';
import Images_slider from './Components/Images_slider';
import HomeProduct from './Components/HomeProduct';
import Solo from './Components/Solo';
import About from './Components/About';
import Footer from './Components/Footer';
import Whatsapp from './Components/Whatsapp';


const App = () => {
  const theme = {
    colors: {
      color: 'black',
      background: 'white'
    }
  }

  return (
    <ThemeProvider theme={theme}>
      <BrowserRouter>
        <Global_Styles />
        <Slider />
        <Navbor />

        <Routes>
          {/* Home Page */}
          <Route path="/" element={
            <>
              <Images_slider />
              <HomeProduct />
            </>
          } />

          {/* Detail Page */}
          <Route path="/product/:id" element={<Solo/>} />
        </Routes>
        <About/>
         <Whatsapp/>
        <Footer/>
      </BrowserRouter>
    </ThemeProvider>
  )
}

export default App;