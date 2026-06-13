function Home() {
    return (
        <>
        <div className='home'>
            <header id='header' >Home Page</header>
            <nav id='nav'>
                <a href="/">Home</a>
                <a href="/about">About</a>
                <a href="/contact">Contact</a>
            </nav>
            <div className='home-container'>
                This is the home page for my application.
            </div>
        </div>
        </>
    )
}

export default Home;