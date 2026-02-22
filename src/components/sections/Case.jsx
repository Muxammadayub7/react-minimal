import '../../assets/styles/case.css'
import CaseLogo from '../../assets/images/case/case__logo.svg'

function Case() {
	const caseData = [
		{
			id: 1,
			text: 'For a local restaurant, we implemented a targeted PPC campaign that resulted in a 50% increase in website traffic and a 25% increase in sales.',
			descr: 'Learn more',
			img: CaseLogo,
		},
		{
			id: 2,
			text: 'For a local restaurant, we implemented a targeted PPC campaign that resulted in a 50% increase in website traffic and a 25% increase in sales.',
			descr: 'Learn more',
			img: CaseLogo,
		},
		{
			id: 3,
			text: 'For a local restaurant, we implemented a targeted PPC campaign that resulted in a 50% increase in website traffic and a 25% increase in sales.',
			descr: 'Learn more',
			img: CaseLogo,
		},
	]

	return (
		<section className='case'>
			<div className='case__container container'>
				<div className='case__texts'>
					<h2 className='case__texts__title'>Case Studies</h2>
					<p className='case__texts__descr'>
						Explore Real-Life Examples of Our Proven Digital Marketing Success
						through Our Case Studies
					</p>
				</div>

				<div className='case__inner'>
					<div className='case__inner__row'>
						{caseData.map(item => (
							<div key={item.id} className='case__inner__row__col'>
								<p className='case__inner__row__col__text'>{item.text}</p>
								<div className='case__inner__row__col__flex'>
								<p className='case__inner__row__col__descr'>{item.descr}</p>
								<img className='case__inner__row__col__img' src={item.img} alt='case logo'
								/>
								</div>
							</div>
						))}
					</div>
				</div>
			</div>
		</section>
	)
}

export default Case
