import { useState } from "react";
const ButtonLanguage = ({ title }) => {
  const [selected, setSelected] = useState(null);
  const select = () => {
    if (selected === null) {
      setSelected(true);
    } else {
      setSelected(null);
    }
  };

  return (
    <button onClick={select} className={selected && "selected"}>
      {title}
    </button>
  );
};
export default ButtonLanguage;
