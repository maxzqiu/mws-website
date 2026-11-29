import { useState,useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { BrowserRouter as Router, Routes, Route, Link} from "react-router-dom"
import Forecasts from "./detailedForecasts"
import Radar from "./radar"
import { LOCATIONS, UNITS, PRODUCTS, MARINELOCATIONS, MARINEPRODUCTS} from "./directory.jsx"
import Synopsis from "./synopsis.jsx"
import ForecastDiscussion from "./forecastDiscussion.jsx"
import MWSForecasts from "./mwsForecasts.jsx"
import BriefingPage from "./briefingPage.jsx"
import './color-codes.css'


export function Presentations(){
  return (
    <>
      <h2>MWS Presentations</h2>
      <div className="presentations">
      <button><Link to="/presentations/significant-wildfire-forecast-2025">
        
        
        <img width="500px" src="/2025-26-wildfire-forecast-poster.png" alt="Significant Wildfire Forecast 2025/26 Poster"></img>
      
      </Link></button>
      <button><Link to="/presentations/hail-vs-snow-sleet-freezing-rain">
        
        
        <img width="500px" src="/hail-snow-sleet-freezing-rain-poster.png" alt="Hail vs. Snow/Sleet/Freezing Rain Poster"></img>
      
      </Link></button>
        <button><Link to="/presentations/santa-ana-winds-in-southern-california">
        
          
          <img width="500px" src="/santa-ana-winds-poster.png" alt="Santa Ana Winds Presentation Poster"></img>
        
        </Link></button>
        <button><Link to="/presentations/upper-level-and-surface-high-and-low-pressure">
        
        
          <img width="500px" src="/high-and-low-pressure-poster.png" alt="High and Low Pressure Presentation Poster"></img>
        
        </Link></button>
        
        <button><Link to="/presentations/causes-of-the-marine-layer-in-coastal-southern-california">
        
 
          <img width="500px" src="/marine-layer-poster.png" alt="The Marine Layer Presentation Poster"></img>
        
        </Link></button>
        <button><Link to="/presentations/active-wildfire-season-2024">
        
 
          <img width="500px" src="/wildfire-season-poster.png" alt="Active Wildfire Season Presentation Poster"></img>
        
        </Link></button>
      </div>
      
    </>
  )
}
function CreatePage({title, name}){
  return (
    <>
    <h2>{title}</h2>
    <embed
            src={name}
            type="application/pdf"
            className="embed"
            
            >
    </embed>
    </>
  )
}

export function WeatherReports(){
  return (
    <>
      <h2>Latest MWS Weather Report</h2>
      {/*<h4><Link to="/weather-reports/minnesota">Click here to see Minnesota weather reports! </Link></h4>*/}
      <p>Note: Please double check the date to make sure you are not viewing an outdated presentation! </p>
      <p>This display may not work on mobile phones. A laptop or desktop computer is recommended.</p>
      <embed
            src={"/weather-report.pdf"}
            type="application/pdf"
            className="embed"
            
            >
    </embed>
    
    </>
  )
}

export function MNWeatherReports(){
  return (
    <>
      <h2>Latest Minnesota Weather Report</h2>
      <p>Note: Please double check the date to make sure you are not viewing an outdated presentation! </p>
      <p>This display may not work on mobile phones. A laptop or desktop computer is recommended.</p>
      <embed
            src={"/mn-weather-report.pdf"}
            type="application/pdf"
            className="embed"
            
            >
    </embed>
    
    </>
  )
}

export function About(){
  return (
    <>
      <h3>About MWS</h3>
      <p className="about">Max's Weather Service delivers weather forecasts and written forecast discussions for a portion of 
        Southern California, including Orange and Los Angeles Counties. 

        
      </p>
      <p className="about">Beware! MWS Forecasts are not official should not be used to make decisions regarding the protection of life or property. 
        Also, MWS Forecasts are created using a blend of weather models from the National Oceanic Atmospheric Administration (NOAA) and European Centre for Medium Range Weather Forecasts (ECMWF).


      </p>
      <p className="about">Questions? Email me and I will get back to you as soon as possible!  </p>
    </>
  )
}



export function Home(){
  return (
    <>
    <BriefingPage />
      <div className="news">
        <h4 className="mws_info">MWS Info</h4>
        <Link to="/info/daily-hazards-table"><button>MWS General Forecast Product: Daily Hazards Table Info</button></Link>
        <br></br>
        <Link to="/info/wet_bulb_globe_temp"><button>What is Wet Bulb Globe Temperature?</button></Link>
        <br></br>
        <a href="https://forecasts-mws.vercel.app"><button>7-Day Forecasts</button></a>
        <br></br>
        <a href="https://observation-mws.vercel.app"><button>Current Observations</button></a>
      </div>
      
      <div className="home">
        
      </div>
      
      
    </>
  )
}

function ForecastsNavBar(){
  return (
    <>
      <h3>Forecasts</h3>
      <ul>
        <li><Link to="/forecasts/detailed-forecasts">Land Forecasts</Link></li>
        <li><Link to="/forecasts/detailed-forecasts/marine">National Weather Service Marine Forecasts</Link></li>
        <li><Link to="/forecasts/forecast-discussion">Forecaster's Discussion</Link></li>
        
        <li><Link to="/forecasts/qpf">6 Hour Rainfall Forecasts</Link></li>
        <li><Link to="/forecasts/24HourRainfall">24 Hour Rainfall Forecasts</Link></li>
        <li><Link to="/forecasts/heatrisk">Excessive Heat Forecasts</Link></li>
        <li><Link to="/forecasts/tropical">Tropical Weather Forecast</Link></li>
        <li><Link to="/forecasts/excessiverain">Excessive Rainfall Forecast</Link></li>
        <li><Link to="/forecasts/fireweather">Fire Weather Forecast</Link></li>
        <li><Link to="/forecasts/densefog">Dense Fog Forecast</Link></li>
        

      </ul>
      
    </>
  )
}

export function NavBar(){
  let [checked,setChecked]=useState(false);
  
  return (
    <>
      <div className="nav-parent-container">

      
      <nav>
      <button
        className="toggle-menu"
        onClick={() => {
          if (checked) {
            setChecked(false);
          } else {
            setChecked(true);
          }
        }}
      >
        <img className="menu" src="hamburger_menu.png"></img>
      </button>

        <ul className={checked ? "disappear" : ""} >
          <div className="navigation-bar">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/forecasts">Forecasts</Link></li>
            <li><Link to="/weather-reports">Weather Reports</Link></li>
            <li><Link to="/presentations">Presentations</Link></li>
            <li><Link to="/radar">Radar</Link></li>
            <li><Link to="/about">About MWS</Link></li>

            
            
          </div>
          
          
        </ul>
      </nav>
      </div>
    </>
  )
}

function App() {
  
  
  return (
    <>
      
      
      <Router>
        <div className="one-line">
          <img className="logo" src=".\Screenshot (1053).png" alt="MWS Logo"></img>
          <h2>Max's Weather Service  - Newport Beach, California</h2>
          
        </div>
        
        <h4>Welcome to our website! </h4>
        
        <br></br>
        <NavBar  />
        
        
        
        
        
        
        <Routes>
          <Route path="/" element={<Home />}></Route>
          <Route path="/about" element={<About />}></Route>
          <Route path="/forecasts" element={<ForecastsNavBar />}></Route>
          <Route path="/presentations" element={<Presentations />}></Route>
          <Route path="/weather-reports" element={<WeatherReports />}></Route>
          <Route path="/weather-reports/minnesota" element={<MNWeatherReports />}></Route>
          <Route path="/forecasts/detailed-forecasts" element={
            <>
              
              <button className="go-to-marine"><Link to="/forecasts/detailed-forecasts/marine">Click here for NWS marine forecasts. </Link></button>
              <h2>MWS Detailed Forecasts</h2>
              <MWSForecasts specific={null} />
              {/*<Forecasts products={PRODUCTS} locations={LOCATIONS} units={UNITS} area="land" />*/}
            </>}></Route>
          <Route path="/presentations/santa-ana-winds-in-southern-california" element={<CreatePage 
          title="Santa Ana Winds in Southern California and Analysis on the Jan 7-8, 2025 Santa Ana Wind Event That Fueled The Devastating LA Wildfires"
          name="/Santa-Ana-Winds.pdf"
          />}></Route>

          <Route path="/presentations/significant-wildfire-forecast-2025" element={<CreatePage 
          title="Significant Wildfire Forecast for 2025/26 Fall and Winter"
          name="/Stroll Article Significant Fire Potential - Google Docs.pdf"
          />}></Route>

          <Route path="/presentations/hail-vs-snow-sleet-freezing-rain" element={<CreatePage 
          title="Hail vs. Snow/Sleet/Freezing Rain Presentation"
          name="/Hail vs. Snow_Sleet_Freezing Rain Presentation MWS.pdf"
          />}></Route>

          <Route path="/info/daily-hazards-table" element={<CreatePage 
          title="MWS Daily Hazards Table Information"
          name="/daily-hazards-table-info.pdf"
          />}/>
          <Route path="/presentations/upper-level-and-surface-high-and-low-pressure" 
          element={<CreatePage  title="Upper Level and Surface High and Low Pressure"
            name="/upper-level-and-surface-high-and-low-pressure.pdf" />
          }
          ></Route>
          <Route path="/presentations/causes-of-the-marine-layer-in-coastal-southern-california" 
          element={<CreatePage title="Causes of the Marine Layer in Coastal Southern California"
          name="/the-marine-layer-in-coastal-southern-california.pdf"/>}></Route>
          <Route path="/presentations/active-wildfire-season-2024" 
          element={<CreatePage title="An Active Wildfire Season is Expected In Fall 2024"
          name="/Very-Active-Wildfire-Season.pdf"/>}></Route>
          <Route path="/forecasts/detailed-forecasts/marine" 
          element={
            <>
            <h2>National Weather Service Detailed Marine Forecasts</h2>
            <p>More information can be found in the Marine section of the MWS Forecast Discussion. </p>
              <Forecasts products={MARINEPRODUCTS} locations={MARINELOCATIONS} units={UNITS} area={"marine"} />
            </>}></Route>
          <Route path="/info/wet_bulb_globe_temp" element={
            <CreatePage title="What is Wet Bulb Globe Temperature?" name="/wet_bulb_globe_temp_info.pdf"></CreatePage>
          }></Route>
          <Route path="/radar" element={
            <Radar />
          }></Route>
          <Route path="/forecasts/forecast-discussion" element={
            <ForecastDiscussion />
          }></Route>

          

          <Route path="/forecasts/heatrisk" element={
            <>
              <h2>Excessive Heat Forecasts</h2>
              <MWSForecasts specific="heatrisk" />
            </>
            
          }></Route>
          

          <Route path="/forecasts/qpf" element={
            <>
              <h2>6 Hour Rainfall Forecasts</h2>
              <MWSForecasts specific="quantitativePrecipitation" />
            </>
            
          }></Route>

          <Route path="/forecasts/tropical" element={
            <>
              <h2>Tropical Weather Forecast</h2>
              <MWSForecasts specific="tropical" />
            </>
            
          }></Route>

          <Route path="/forecasts/excessiverain" element={
            <>
              <h2>Excessive Rainfall Forecast</h2>
              <MWSForecasts specific="excessiveRain" />
            </>
            
          }></Route>

          <Route path="/forecasts/fireweather" element={
            <>
              <h2>Fire Weather Forecast</h2>
              <MWSForecasts specific="fireWeather" />
            </>
            
          }></Route>

           <Route path="/forecasts/densefog" element={
            <>
              <h2>Dense Fog Forecast</h2>
              <MWSForecasts specific="denseFog" />
            </>
            
          }></Route>

          <Route path="/forecasts/24HourRainfall" element={
            <>
              <h2>24 Hour Rainfall Forecast</h2>
              <MWSForecasts specific="24HourRainfall" />
            </>
            
          }></Route>
        </Routes>
        <br></br>
        <br></br>
        <p>This website is still being built! Make sure to check back later to see new features! </p>
      </Router>
      
    </>
    
  )
}

export default App