import "./Header.css"
import Search from "../Search/Search";
import DropDown from "../DropDown/DropDown"
import MiniHeader from "../MiniHeader/miniHeader";

import Button from "../Button/Button";
const Header =() =>{
    return(
        <>
        <div className="Header">
            <section className="hero1">
                <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/6/63/Chewy_pet_food_logo.svg/2560px-Chewy_pet_food_logo.svg.png"alt="chewy logo"className="chewy-logo"/>
             
            </section>
            <section className="hero2">
              <Search/> 
               
            </section>
            <section className="drop">
                 <DropDown/> 
            </section>
        </div>
        <MiniHeader />
        
        </>
        
    )
}
export default Header;