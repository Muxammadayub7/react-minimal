import '../../assets/styles/service.css'
import ServiceImg1 from '../../assets/images/servicess/service__img__1.png'
import ServiceImg2 from '../../assets/images/servicess/service__img__2.png'
import ServiceImg3 from '../../assets/images/servicess/service__img__3.png'
import ServiceImg4 from '../../assets/images/servicess/service__img__4.png'
import ServiceImg5 from '../../assets/images/servicess/service__img__5.png'
import ServiceImg6 from '../../assets/images/servicess/service__img__6.png'
import ServiceArrow1 from '../../assets/images/servicess/service__arrow__1.svg'
import ServiceArrow2 from '../../assets/images/servicess/service__arrow__2.svg'
function Service() {
	const service = [
		{ id: 1, img_1:ServiceImg1},
		{ id: 2, img_2:ServiceImg2},
		{ id: 3, img_3:ServiceImg3},
		{ id: 4, img_4:ServiceImg4},
		{ id: 5, img_5:ServiceImg5},
		{ id: 6, img_6:ServiceImg6},
	]
	return (
		<section className='service'>
			<div className='service__container container'>
				<div className='service__texts'>
					<h3 className='service__texts__title'>Services</h3>
					<p className='service__texts__text'>
						At our digital marketing agency, we offer a range of services to
						help businesses grow and succeed online. These services include:
					</p>
				</div>

				<div className='service__inner'>
					<div className='service__inner__row'>
						<div className='service__inner__row__col'>
							<h3 className='service__inner__row__col__title'>
								Search engine <br />
							</h3>
							<h3 className="service__inner__row__col__title__1">
								 optimization
							</h3>
							<div className='service__inner__row__col__texts'>
								<img className='service__inner__row__col__texts__img' src={ServiceArrow1} alt="" />
								<p className="service__inner__row__col__texts__descr">Learn more</p>
							</div>
						</div>
						{service.map(images => {
							return(
								<img className='service__inner__row__img' src={images.img_1} alt="" />
							)
						})
						}
					</div>
					<div className='service__inner__row__1'>
						<div className='service__inner__row__col'>
							<h3 className='service__inner__row__col__title__4'>
								Search engine <br />
							</h3>
							<h3 className="service__inner__row__col__title__5">
								 optimization
							</h3>
							<div className='service__inner__row__col__texts'>
								<img className='service__inner__row__col__texts__img' src={ServiceArrow1} alt="" />
								<p className="service__inner__row__col__texts__descr">Learn more</p>
							</div>
						</div>
						{service.map(images => {
							return(
								<img className='service__inner__row__img' src={images.img_2} alt="" />
							)
						})
						}
					</div>
					<div className='service__inner__row__2'>
						<div className='service__inner__row__col'>
							<h3 className='service__inner__row__col__title__2'>
								Search engine <br />
							</h3>
							<h3 className="service__inner__row__col__title__3">
								 optimization
							</h3>
							<div className='service__inner__row__col__texts'>
								<img className='service__inner__row__col__texts__img' src={ServiceArrow2} alt="" />
								<p className="service__inner__row__col__texts__descr__1">Learn more</p>
							</div>
						</div>
						{service.map(images => {
							return(
								<img className='service__inner__row__img' src={images.img_3} alt="" />
							)
						})
						}
					</div>
					<div className='service__inner__row'>
						<div className='service__inner__row__col'>
							<h3 className='service__inner__row__col__title'>
								Search engine <br />
							</h3>
							<h3 className="service__inner__row__col__title__1">
								 optimization
							</h3>
							<div className='service__inner__row__col__texts'>
								<img className='service__inner__row__col__texts__img' src={ServiceArrow1} alt="" />
								<p className="service__inner__row__col__texts__descr">Learn more</p>
							</div>
						</div>
						{service.map(images => {
							return(
								<img className='service__inner__row__img' src={images.img_4} alt="" />
							)
						})
						}
					</div>
					<div className='service__inner__row__1'>
						<div className='service__inner__row__col'>
							<h3 className='service__inner__row__col__title__4'>
								Search engine <br />
							</h3>
							<h3 className="service__inner__row__col__title__5">
								 optimization
							</h3>
							<div className='service__inner__row__col__texts'>
								<img className='service__inner__row__col__texts__img' src={ServiceArrow1} alt="" />
								<p className="service__inner__row__col__texts__descr">Learn more</p>
							</div>
						</div>
						{service.map(images => {
							return(
								<img className='service__inner__row__img' src={images.img_5} alt="" />
							)
						})
						}
					</div>
					<div className='service__inner__row__2'>
						<div className='service__inner__row__col'>
							<h3 className='service__inner__row__col__title__2'>
								Search engine <br />
							</h3>
							<h3 className="service__inner__row__col__title__3">
								 optimization
							</h3>
							<div className='service__inner__row__col__texts'>
								<img className='service__inner__row__col__texts__img' src={ServiceArrow2} alt="" />
								<p className="service__inner__row__col__texts__descr__1">Learn more</p>
							</div>
						</div>
						{service.map(images => {
							return(
								<img className='service__inner__row__img' src={images.img_6} alt="" />
							)
						})
						}
					</div>
				</div>
			</div>
		</section>
	)
}

export default Service
