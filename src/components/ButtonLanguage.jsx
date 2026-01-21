import { useState } from "react";

import DescriptionLanguage from "./DescriptionLanguage";

const ButtonLanguage = ({
  title,
  description,
  currentOpen,
  definedCurrentOpen,
}) => {
  return (
    <>
      <button
        onClick={definedCurrentOpen}
        className={currentOpen ? "selected" : ""}
      >
        {title}
      </button>
      {currentOpen && (
        <DescriptionLanguage title={title} description={description} />
      )}
    </>
  );
};
export default ButtonLanguage;
