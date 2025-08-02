 import "./Card1.css"

const Card1 = ({src, text}) => {
    return(
        <div class="Card1">
          <img src={src} alt="" />
          <p>{text}</p>
        </div>
    )
}

export default Card1;
