import { useState } from "react";

import DescriptionLanguage from "./DescriptionLanguage";

const ButtonLanguage = ({ title, description }) => {
  const [selected, setSelected] = useState(null);
  const select = () => {
    if (selected === null) {
      setSelected(true);
    } else {
      setSelected(null);
    }
  };
  return (
    <>
      {" "}
      <button onClick={select} className={selected && "selected"}>
        {title}
      </button>
      {selected && (
        <DescriptionLanguage title={title} description={description} />
      )}
    </>
  );
};
export default ButtonLanguage;
