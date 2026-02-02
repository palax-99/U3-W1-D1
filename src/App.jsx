import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import TextComponent from "./components/TextComponent";
import ImageComponent from "./components/ImageComponent";

function App() {
  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <p className="read-the-docs">Click on the Vite and React logos to learn more</p>
      <div>
        <TextComponent characteristich="characteristich" text="Sono riuscito a usare React" />
        <TextComponent characteristich="characteristich2" text="Ho replicato la funzione" />
      </div>
      <div>
        <ImageComponent src="https://static0.gamerantimages.com/wordpress/wp-content/uploads/2023/06/ryomen-sukuna.jpg" alt="Sukuna" className="sukuna" />
        <ImageComponent src="https://static0.gamerantimages.com/wordpress/wp-content/uploads/2023/03/satoro-gojo.jpg" alt="Gojo" className="sukuna" />
      </div>
    </>
  );
}

export default App;
