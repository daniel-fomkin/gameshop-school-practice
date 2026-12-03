import './Header.css'
import Logo from '/assets/images/logo.png'

export default function Header({ title }){
    return(
        <header>
            <nav>
                <div className='logo'>
                    <img src={Logo} alt='logo' />
                    <h1>{title}</h1>
                </div>

                <div className='info'>
                    <h3>Žaidimu parduotuvė</h3>

                    <h3>LT / EUR</h3>
                </div>
            </nav>

            <div className='hero'>
                <div className='decor'>
                    GAME ON
                </div>

                <h2>Kitas tavo nuotykis</h2>
                <h3>Atrask. Žaisk. Kartok.</h3>
            </div>
        </header>
    )
}