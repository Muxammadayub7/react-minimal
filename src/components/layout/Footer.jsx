import '../../assets/styles/footer.css'
import FooterLogo from '../../assets/images/footer/footer__logo.svg'
import FooterImg1 from '../../assets/images/footer/footer__img__1.svg'
import FooterImg2 from '../../assets/images/footer/footer__img__2.svg'
import FooterImg3 from '../../assets/images/footer/footer__img__3.svg'

function Footer() {
	const footerdata = [
		{ id: 1, li: 'About us' },
		{ id: 2, li: 'Services' },
		{ id: 3, li: 'Use Cases' },
		{ id: 4, li: 'Pricing' },
		{ id: 5, li: 'Blog' },
		{ id: 6, img: FooterImg1 },
		{ id: 7, img: FooterImg2 },
		{ id: 8, img: FooterImg3 },
	]
	return (
		<footer className='footer'>
			<div className='footer__container container'>
				<div className='footer__inner'>
					<a href='./Footer.jsx' className='footer__inner__logo'>
						<img src={FooterLogo} alt='' className='footer__inner__logo' />
					</a>
					<ul className='footer__list'>
						{footerdata.map(item => {
							return (
								<li key={item.id} className='footer__list__item'>
									<a href='' className='footer__list__link'>
										{item.li}
									</a>
								</li>
							)
						})}
					</ul>
					<div className='footer__inner__images'>
						{footerdata.map(images => {
							return <img src={images.img} alt='' className='footer__inner__images__img' />
						})}
					</div>
				</div>
				<div className='footer__row'>
					<div className='footer__row__texts'>
						<h3 className='footer__row__texts__title'>Contact us:</h3>
						<p className='footer__row__texts__text'>Email: info@positivus.com</p>
						<p className='footer__row__texts__text'>Phone: 555-567-8901</p>
						<p className='footer__row__texts__text'>
							Address: 1234 Main St Moonstone City, Stardust State 12345
						</p>
					</div>
					<div className='footer__row__col'>
						<input type='Email' className='footer__row__col__input' placeholder='Email' />
						<button className='footer__row__col__btn'>Subscribe to news</button>
					</div>
				</div>
				<hr className="footer__line" />
				<div className='footer__texts'>
					<p className="footer__texts__text">© 2023 Positivus. All Rights Reserved.</p>
					<a href="" className="footer__texts__text">
						Privacy Policy
					</a>
				</div>
			</div>
		</footer>
	)
}

export default Footer
