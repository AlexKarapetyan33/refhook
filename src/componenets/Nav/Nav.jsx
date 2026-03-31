import '../style/style.css'

export const Nav = ({ homeRef, aboutRef, scroll }) => {
    console.log(homeRef, aboutRef)
    return (
        <>
            <nav className='navbar'>
                <button onClick={() => scroll(homeRef)}>Home</button>
                <button onClick={() => scroll(aboutRef)}>About</button>
            </nav>
        </>
    )
}
