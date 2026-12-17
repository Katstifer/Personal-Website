import './App.css'

import imgPortrait from './assets/img/placeholderPortrait.png'

import imgArcadePond from './assets/img/PixelArcade_FrogPond.png'
import imgArcadeMain from './assets/img/PixelArcade_Main.png'
import imgArcadeSpace from './assets/img/PixelArcade_SpaceMain.png'
import imgArcadePrize from './assets/img/PixelArcade_Prize.png'

import imgStardoomIntro from './assets/img/StarDOOMIntroEvent.png'
import imgStardoomBaron from './assets/img/StarDOOMBaron.png'
import imgStardoomDoomGuy from './assets/img/StarDOOMDoomGuy.png'
import imgStardoomFacility from './assets/img/StarDOOMFacility.png'
import imgStardoomMaru from './assets/img/StarDOOMMaru.png'

import { Carousel } from './Carousel';

function App() {

  return (
    <>
      <div id="backgroundImage">
        <div id="imageIntro">
          <div id="intro">
            <h2>Emma Wood</h2>
            <hr/>
            <h2>Game and Web Developer</h2>
          </div>
        </div>
      </div>
            <header>
        <div>
          <div id="headerOptions">
            <h4>Bio</h4>
            <h4>Personal</h4>
            <h4>Professional</h4>
            <h4>Resume</h4>
          </div>
        </div>
      </header>
      <div className="sectionContainer">
        <div id="secAbout" className="portfolioSection">
          <h2>About Me</h2>
          <div class="aboutContainer">
            <img
            src={imgPortrait}>
            </img>
            <div id="bioContents">
              <h3>Bio</h3>
              <p>
                I'm currently a fourth-year student at Rochester Instutite of Technology pursing a Bachelor's of Science in Game Design and Development with a minor in Software Engineering and additional focus in frontend web development. 
              </p>
            </div>
          </div>
        </div>
        <div id="secGameDevelopment" className="portfolioSection">
          <h2>Game Development Projects</h2>
          <div className="projectSection" id="StarDOOM">
            <Carousel autoplay={true} interal={4000} containerWidth={60}>
              <img
                src={imgStardoomIntro}
                alt="Stardoom Intro Quest"
              />

              <img
                src={imgStardoomMaru}
                alt="Stardoom Quest with Maru"
              />


              <img
                src={imgStardoomFacility}
                alt="Stardoom Custom Facility"
              />

              <img
                src={imgStardoomDoomGuy}
                alt="Stardoom DOOM Guy"
              />

              <img
                src={imgStardoomBaron}
                alt="Stardoom Baron Quest"
              />
            </Carousel>
            <div className="projectInfo">
              <h3>StarDOOM: A Stardew Valley Mod</h3>
              <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Cumque, similique reprehenderit praesentium ad commodi rem eum quae. Minima porro repudiandae in eos error perspiciatis temporibus perferendis doloremque quisquam velit sit nam culpa excepturi, cum iste itaque iusto voluptas possimus quos quasi quibusdam placeat assumenda earum illum! Mollitia voluptatum porro deleniti!</p>
            </div>
          </div>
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
