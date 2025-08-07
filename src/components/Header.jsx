export default function Header(props) {
    const {handleToggleMenu} = props 
    // changed name from Pokédex to Poképedia, sounds better to the users
    return (
        <header>
            <button onClick={handleToggleMenu} className="open-nav-button">
                <i className="fa-solid fa-bars"></i>
            </button>
            <h1 className="text-gradient">Poképedia</h1>
        </header>
            
    )
}

