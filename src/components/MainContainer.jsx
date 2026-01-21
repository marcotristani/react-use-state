import DescriptionLanguage from "./DescriptionLanguage";
import ButtonLanguage from "./ButtonLanguage";
import languages from "../data/languages";

import { useState } from "react";

const MainContainer = () => {
  return (
    <main>
      <div className="container-button">
        {languages.map((language) => (
          <ButtonLanguage key={language.id} title={language.title} />
        ))}
      </div>
      {/* <DescriptionLanguage /> */}
    </main>
  );
};

export default MainContainer;
