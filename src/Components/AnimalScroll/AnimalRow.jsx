import ImageCard from './ImageCard';
import './AnimalScroll.css';

function AnimalRow({ title, images }) {
  return (
    <div className="animal-row">
      <h2 className="animal-title">{title}</h2>
      <div className="image-scroll">
        {images.map((img, index) => (
          <ImageCard key={index} src={img} alt={`${title} ${index + 1}`}/>
        ))}
      </div>
    </div>
  );
}

export default AnimalRow;