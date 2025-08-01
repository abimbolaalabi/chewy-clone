import "./Button.css"
 const Button =({label,TheButton})=>{
    return(
       
        <button className="button" style={TheButton}>
        {label}
        </button>
      
    )
 }
 export default Button