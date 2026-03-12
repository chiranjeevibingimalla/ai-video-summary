import './Header.css'

function Header() {
  return (
    <header className="header" id="app-header">
      <div className="header__brand">
        <div className="header__logo">AI</div>
        <div>
          <div className="header__title">AI Video Summary</div>
          <div className="header__subtitle">Smart Summaries, Instantly</div>
        </div>
      </div>
      <nav className="header__nav">
        <a href="#" className="header__nav-link">Browse</a>
        <a href="#" className="header__nav-link">Trending</a>
        <a href="#" className="header__nav-link">My Library</a>
      </nav>
    </header>
  )
}

export default Header
