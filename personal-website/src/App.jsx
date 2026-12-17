import './App.css'
import imgHeadshot from './assets/img/skeletonShield.png'
import imgBackground from './assets/img/testbackground.jpg'

import imgArcadePond from './assets/img/PixelArcade_FrogPond.png'
import imgArcadeMain from './assets/img/PixelArcade_Main.png'
import imgArcadeSpace from './assets/img/PixelArcade_SpaceMain.png'
import imgArcadePrize from './assets/img/PixelArcade_Prize.png'

import { Carousel } from './Carousel';

function App() {

  return (
    <>
      <header>
        <div>
          <div id="headerName">
            <h2>Emma Wood</h2>
          </div>
          <div id="headerOptions">
            <h4>Games</h4>
            <h4>Web</h4>
            <h4>Art</h4>
            <h4>Contact</h4>
          </div>
        </div>
      </header>
      <div id="backgroundImage">
        <div id="imageIntro">
          <div id="headshotImage" className="clipShape">
            <img src={imgHeadshot} className="clipImage"></img>
          </div>
          <div id="intro">
            <h2>About</h2>
            <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Fuga minima fugit asperiores maxime id, corporis veniam ipsa autem, debitis modi ratione esse rem, accusamus quos molestias! Maiores assumenda dolores cumque quod sequi dolor commodi voluptate eum iusto ad sint blanditiis consectetur odit nobis, amet sapiente culpa porro fuga veritatis facilis.</p>
          </div>
        </div>
      </div>
      <div className="sectionContainer">
        <div id="secGameDevelopment" className="portfolioSection">
          <h2>Game Development Projects</h2>
          <div className="projectSection" id="PixelArcade">
            <Carousel autoplay={true} interal={4000} containerWidth={30}>
              <img
                src={imgArcadeMain}
                alt="Crane Arcade Game Main Screen"
              />

              <img
                src={imgArcadePond}
                alt="Crane Arcade Game Pond Level"
              />

              <img
                src={imgArcadePrize}
                alt="Crane Arcade Game Prize Scren"
              />

              <img
                src={imgArcadeSpace}
                alt="Crane Arcade Game Space Level"
              />
            </Carousel>
            <div className="projectInfo">
              <h3>Pixel Arcade</h3>
              <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Cumque, similique reprehenderit praesentium ad commodi rem eum quae. Minima porro repudiandae in eos error perspiciatis temporibus perferendis doloremque quisquam velit sit nam culpa excepturi, cum iste itaque iusto voluptas possimus quos quasi quibusdam placeat assumenda earum illum! Mollitia voluptatum porro deleniti!</p>
            </div>
          </div>
        </div>
        <div id="secWeb" className="portfolioSection">
          <h2>Web Development Projects</h2>
        </div>
        <div id="secArt" className="portfolioSection">
          <h2>Art and Graphics Projects</h2>
        </div>
        <div id="contact">
          <h2>Contact Me</h2>
          <div>

          </div>
        </div>
      </div>
    </>
  )
}

export default App
