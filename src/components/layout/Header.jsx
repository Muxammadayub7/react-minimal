import '../../assets/styles/header.css'
import HeaderLogo from '../../assets/images/header/header__logo.svg'

function Header() {
	const header = [
		{id:1, li:"About us"},
		{id:2, li:"Services"},
		{id:3, li:"Use Cases"},
		{id:4, li:"Pricing"},
		{id:5, li:"Blog"},
	]
	return (
		<header className='header'>
			<div className="header__container container">
				<a href="./Header.jsx" className="header__logo">
					<img src={HeaderLogo} alt="" className="header__logo" />
				</a>
				<ul className="nav__list">
					{header.map(item => {
						return(
							<li className='nav__item'>
								<a href="#" className="nav__link">{item.li}</a>
							</li>
						)
					})}
					<button className='header__btn'>Request a quote</button>
				</ul>
				<button className='header__menu'>
					<i class="fa-solid fa-bars"></i>
				</button>
			</div>
		</header>
	)
}

export default Header
