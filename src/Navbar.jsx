// a nav bar 
import './App.css'


function Navbar() {

    const links = ["home", "about", "contact", "Blog", "Login"];

    return (
        <nav>
            <h1> Generate CV</h1>
            <div className ="links">
                {links.map((link) => {
                    return <a href={`/${link}`} key={link}>{link}</a>
                })}
            </div>
        </nav>
    )
}

export default Navbar;