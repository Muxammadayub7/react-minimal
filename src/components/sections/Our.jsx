import '../../assets/styles/our.css'
import OurImg from '../../assets/images/our/our__logo.png'
import OurImg1 from '../../assets/images/our/our__img.svg'
function Our() {
	return (
		<section className='our'>
			<div className='our__container container'>
				<div className='oru__flex'>
					<h2 className='our__title'>Testimonials</h2>
					<p className='our__text'>
						Hear from Our Satisfied Clients: Read Our Testimonials to Learn More
						about Our Digital Marketing Services
					</p>
				</div>
				<div className='our__inner'>
					<div className='our__inner__row'>
						<img className='our__inner__row__img' src={OurImg} alt='' />
						<div className='our__inner__row__col'>
							<h3 className='our__inner__row__title'><span>John Smith</span><br /> Marketing Director at XYZ Corp</h3>
						</div>
						<img className='our__inner__img__1' src={OurImg1} alt="" />
					</div>
				</div>
			</div>
		</section>
	)
}

export default Our
