import { useState } from "react";
import languages from "./data/languages";

function App() {
  const [stato, useStato] = useState(0);

  return (
    <>
      <header>
        <h1>Learn Web Development</h1>
      </header>
      <main>
        <div className="container-button">
          <button>HTML</button>
          <button className="selected">HTML</button>
          <button>HTML</button>
          <button>HTML</button>
          <button>HTML</button>
        </div>
        <div className="container-description">
          <h3>HTML</h3>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Sed eius
            unde adipisci, explicabo totam odio. Non, aut maiores! Debitis quasi
            nam natus quo voluptatem sed fugiat veritatis omnis similique
            placeat!
          </p>
        </div>
      </main>
    </>
  );
}

export default App;
