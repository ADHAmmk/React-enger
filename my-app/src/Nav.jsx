
function Kap() {
    const links = ['Home', 'About Me', 'Skills', 'Projects', 'Achievements', 'Contact']

    return (
        <nav aria-label="Main navigation">
            <h1 className="dt">ADHAM MOHAMED</h1>
            <ul className="dd desktop-nav">
                {links.map((link) => (
                    <li key={link}><a className="we" href="">{link}</a></li>
                ))}
            </ul>
            <details className="mobile-nav">
                <summary aria-label="Toggle navigation menu">
                    <span aria-hidden="true" />
                    <span aria-hidden="true" />
                    <span aria-hidden="true" />
                </summary>
                <ul className="mobile-menu">
                    {links.map((link) => (
                        <li key={link}><a className="we" href="">{link}</a></li>
                    ))}
                </ul>
            </details>
        </nav>
    )
}

export default Kap