export default function Layout(props) {
    return(
        <>
            <header>
                <h1 className="text-gradient">Copacetic</h1>
            </header>
            <main className="main">    
                {props.children}
            </main>
            <footer>
                <small>Created by </small>
                <a className="first" target="_redirect" href="https://www.linkedin.com/in/ashish-kumar-893809330/">
                        <img src="https://avatars.githubusercontent.com/u/195551760?s=400&u=4ff3f39293bac341d7c49fd153b3fbfc2cf0d62e&v=4" alt="pfp" />
                        <p>@ashish</p>
                        <i className="fa-brands fa-square-linkedin"></i>
                </a>
            </footer>
            
        </>
        
    )
}