import { useState } from "react";

import DescriptionLanguage from "./DescriptionLanguage";

const ButtonLanguage = ({ title, currentOpen, definedCurrentOpen }) => {
  return (
    <>
      <button
        onClick={definedCurrentOpen}
        className={currentOpen ? "selected" : ""}
      >
        {title}
      </button>
    </>
  );
};
export default ButtonLanguage;
