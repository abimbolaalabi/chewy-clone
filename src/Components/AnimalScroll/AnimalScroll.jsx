import AnimalRow from './AnimalRow';
import './AnimalScroll.css'
const AnimalScroll = ({ data }) => {
  return (
    <div className="animal-scroll">
      {data.map((animal, index) => (
        <AnimalRow key={index} title={animal.title} images={animal.images} />
      ))}
    </div>
  );
};

export default AnimalScroll;