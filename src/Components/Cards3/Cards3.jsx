import "./Cards3.css"
import contents from "./Cards2Array"
const Cards2=()=>{
    return(<div className="parentingmadeeasy">
      <h2>Pet parenting made easy</h2>
      <div className="parenting-features  ">
        {contents.map((item) => (
          <div key={item.id} className="parenting-item">
            <img src={item.src} alt={item.text} />
            <p>{item.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
};


export default Cards2