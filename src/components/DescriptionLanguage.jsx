const DescriptionLanguage = ({ title, description, currentOpen }) => {
  return (
    <div className="description">
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
};

export default DescriptionLanguage;
