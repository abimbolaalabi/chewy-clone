import "./Card2.css"
const Card2 = ({src,text}) => {
    return (
        <div class="top">
            <img src={src} alt="" />
            <p>{text}</p>
        </div>
    )
}
export default Card2;