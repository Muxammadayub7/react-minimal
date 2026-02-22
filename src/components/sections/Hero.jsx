import '../../assets/styles/hero.css'
import HeroLogo from '../../assets/images/hero/hero__logo.svg'
function Hero() {
	return (
		<section className='hero'>
			<div className='hero__container container'>
				<div className='hero__inner'>
					<h2 className="hero__title">
						Navigating the digital landscape for success
					</h2>
					<p className="hero__text">Our digital marketing agency helps businesses grow and succeed online through a range of services including SEO, PPC, social media marketing, and content creation.</p>
					<button className='hero__btn'>
						Book a consultation
					</button>
				</div>
				<img src={HeroLogo} className='hero__logo' alt="" />
			</div>
		</section>
	)
}

export default Hero
