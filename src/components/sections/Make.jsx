import '../../assets/styles/make.css'
import MakeLogo from '../../assets/images/make/make__logo.svg'
function Make() {
	return (
		<section className='make'>
				<div className="make__container container">
						<div className='make__inner'>
							<h3 className="make__inner__title">Let’s make things happen</h3>
							<p className="make__inner__descr">Contact us today to learn more about how our digital marketing services can help your business grow and succeed online.</p>
							<button className='make__btn'>Get your free proposal</button>
						</div>
						<img className='make__logo' src={MakeLogo} alt="" />
				</div>
		</section>
	)
}

export default Make
