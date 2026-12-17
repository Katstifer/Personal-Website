import './App.css'
import imgHeadshot from './assets/img/skeletonShield.png'
import imgBackground from './assets/img/testbackground.jpg'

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
          <div id="headshotImage" class="clipShape">
            <img src={imgHeadshot} class="clipImage"></img>
          </div>
          <div id="intro">
            <h2>About</h2>
            <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Fuga minima fugit asperiores maxime id, corporis veniam ipsa autem, debitis modi ratione esse rem, accusamus quos molestias! Maiores assumenda dolores cumque quod sequi dolor commodi voluptate eum iusto ad sint blanditiis consectetur odit nobis, amet sapiente culpa porro fuga veritatis facilis.</p>
          </div>
        </div>
      </div>
      <div id="secGameDevelopment" class="portfolioSection">
        <h2>Game Development Projects</h2>
      </div>
      <div id="secWeb" class="portfolioSection">
        <h2>Web Development Projects</h2>
      </div>
      <div id="secArt" class="portfolioSection">
        <h2>Art and Graphics Projects</h2>
      </div>
      <div id="contact">
        <h2>Contact Me</h2>
        <div>

        </div>
      </div>
    </>
  )
}

export default App
