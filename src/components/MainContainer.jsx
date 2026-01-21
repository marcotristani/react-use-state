import ButtonLanguage from "./ButtonLanguage";
import languages from "../data/languages";

import { useState } from "react";

const MainContainer = () => {
  const [selected, setSelected] = useState(null);

  return (
    <main>
      <div className="container-button">
        {languages.map((language) => (
          <ButtonLanguage
            key={language.id}
            title={language.title}
            description={language.description}
            currentOpen={selected === language.id}
            definedCurrentOpen={() =>
              setSelected((current) =>
                selected === language.id ? null : language.id,
              )
            }
          />
        ))}
      </div>
    </main>
  );
};

export default MainContainer;
