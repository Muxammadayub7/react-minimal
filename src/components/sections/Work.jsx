import '../../assets/styles/work.css'
function Work() {
	return (
		<section className='work'>
			<div className='work__container container'>
				<div className='work__flex'>
					<h2 className='work__title'>Our Working Process</h2>
					<p className='work__descr'>
						Step-by-Step Guide to Achieving Your Business Goals
					</p>
				</div>
				<div className='work__inner'>
					<div className='work__inner__row'>
						<div className='work__inner__row__col'>
							<div className='work__inner__row__col__flex'>
								<h1 className='work__inner__row__col__flex__title'>01</h1>
								<h3 className='work__inner__row__col__flex__fescr'>Consultation</h3>
							</div>
							<button className='work__inner__row__col__btn'>
								<i class="fa-solid fa-minus"></i>
							</button>
						</div>
						<hr className="work__inner__row__col__line" />
						<p className="work__inner__row__text">
							During the initial consultation, we will discuss your business goals and objectives, target audience, and current marketing efforts. This will allow us to understand your needs and tailor our services to best fit your requirements.
						</p>
					</div>
					<div className='work__inner__row__1'>
						<div className='work__inner__row__col__1'>
							<div className='work__inner__row__col__flex'>
								<h1 className='work__inner__row__col__flex__title'>02</h1>
								<h3 className='work__inner__row__col__flex__fescr'>Research and Strategy Development</h3>
							</div>
							<button className='work__inner__row__col__btn'>
								<i class="fa-solid fa-plus"></i>
							</button>
						</div>
					</div>
					<div className='work__inner__row__1'>
						<div className='work__inner__row__col__1'>
							<div className='work__inner__row__col__flex'>
								<h1 className='work__inner__row__col__flex__title'>03</h1>
								<h3 className='work__inner__row__col__flex__fescr'>Implementation</h3>
							</div>
							<button className='work__inner__row__col__btn'>
								<i class="fa-solid fa-plus"></i>
							</button>
						</div>
					</div>
					<div className='work__inner__row__1'>
						<div className='work__inner__row__col__1'>
							<div className='work__inner__row__col__flex'>
								<h1 className='work__inner__row__col__flex__title'>04</h1>
								<h3 className='work__inner__row__col__flex__fescr'>Monitoring and Optimization</h3>
							</div>
							<button className='work__inner__row__col__btn'>
								<i class="fa-solid fa-plus"></i>
							</button>
						</div>
					</div>
					<div className='work__inner__row__1'>
						<div className='work__inner__row__col__1'>
							<div className='work__inner__row__col__flex'>
								<h1 className='work__inner__row__col__flex__title'>05</h1>
								<h3 className='work__inner__row__col__flex__fescr'>Reporting and Communication</h3>
							</div>
							<button className='work__inner__row__col__btn'>
								<i class="fa-solid fa-plus"></i>
							</button>
						</div>
					</div>
					<div className='work__inner__row__1'>
						<div className='work__inner__row__col__1'>
							<div className='work__inner__row__col__flex'>
								<h1 className='work__inner__row__col__flex__title'>06</h1>
								<h3 className='work__inner__row__col__flex__fescr'>Continual Improvement</h3>
							</div>
							<button className='work__inner__row__col__btn'>
								<i class="fa-solid fa-plus"></i>
							</button>
						</div>
					</div>
				</div>
			</div>
		</section>
	)
}

export default Work
