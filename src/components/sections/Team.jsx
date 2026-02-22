import '../../assets/styles/team.css'
import TeamIn from '../../assets/images/team/team__in.svg'
import TeamImg1 from '../../assets/images/team/team__img__1.png'
import TeamImg2 from '../../assets/images/team/team__img__2.png'
import TeamImg3 from '../../assets/images/team/team__img__3.png'
import TeamImg4 from '../../assets/images/team/team__img__4.png'
import TeamImg5 from '../../assets/images/team/team__img__5.png'
import TeamImg6 from '../../assets/images/team/team__img__6.png'

function Team() {
	return (
		<section className='team'>
			<div className="team__container container">
				<div className='team__flex'>
					<h2 className="team__flex__title">Team</h2>
					<p className="team__flex__text">Meet the skilled and experienced team behind our successful digital marketing strategies</p>
				</div>
				<div className='team__inner'>
					<div className="team__inner__row">
						<div className='team__inner__row__col'>
							<div className="team__inner__row__col__flex">
								<img className='team__inner__row__col__flex__img' src={TeamImg1} alt="" />
								<div className="team__inner__row__col__flex__texts">
									<p className='team__inner__row__col__flex__texts__text'>John Smith</p>
									<span className='team__inner__row__col__flex__texts__span'>CEO and Founder</span>
								</div>
							</div>
							<img src={TeamIn} alt="" />
						</div>
						<hr className="team__inner__row__col__line" />
						<p className="team__inner__row__text">
							10+ years of experience in digital marketing. Expertise in SEO, PPC, and content strategy
						</p>
					</div>
					<div className="team__inner__row">
						<div className='team__inner__row__col'>
							<div className="team__inner__row__col__flex">
								<img className='team__inner__row__col__flex__img' src={TeamImg2} alt="" />
								<div className="team__inner__row__col__flex__texts">
									<p className='team__inner__row__col__flex__texts__text'>Jane Doe</p>
									<span className='team__inner__row__col__flex__texts__span'>Director of Operations</span>
								</div>
							</div>
							<img src={TeamIn} alt="" />
						</div>
						<hr className="team__inner__row__col__line" />
						<p className="team__inner__row__text">
							10+ years of experience in digital marketing. Expertise in SEO, PPC, and content strategy
						</p>
					</div>
					<div className="team__inner__row">
						<div className='team__inner__row__col'>
							<div className="team__inner__row__col__flex">
								<img className='team__inner__row__col__flex__img' src={TeamImg3} alt="" />
								<div className="team__inner__row__col__flex__texts">
									<p className='team__inner__row__col__flex__texts__text'>Michael Brown</p>
									<span className='team__inner__row__col__flex__texts__span'>Senior SEO Specialist</span>
								</div>
							</div>
							<img src={TeamIn} alt="" />
						</div>
						<hr className="team__inner__row__col__line" />
						<p className="team__inner__row__text">
							10+ years of experience in digital marketing. Expertise in SEO, PPC, and content strategy
						</p>
					</div>
					<div className="team__inner__row">
						<div className='team__inner__row__col'>
							<div className="team__inner__row__col__flex">
								<img className='team__inner__row__col__flex__img' src={TeamImg4} alt="" />
								<div className="team__inner__row__col__flex__texts">
									<p className='team__inner__row__col__flex__texts__text'>Emily Johnson</p>
									<span className='team__inner__row__col__flex__texts__span'>PPC Manager</span>
								</div>
							</div>
							<img src={TeamIn} alt="" />
						</div>
						<hr className="team__inner__row__col__line" />
						<p className="team__inner__row__text">
							10+ years of experience in digital marketing. Expertise in SEO, PPC, and content strategy
						</p>
					</div>
					<div className="team__inner__row">
						<div className='team__inner__row__col'>
							<div className="team__inner__row__col__flex">
								<img className='team__inner__row__col__flex__img' src={TeamImg5} alt="" />
								<div className="team__inner__row__col__flex__texts">
									<p className='team__inner__row__col__flex__texts__text'>Brian Williams</p>
									<span className='team__inner__row__col__flex__texts__span'>Social Media Specialist</span>
								</div>
							</div>
							<img src={TeamIn} alt="" />
						</div>
						<hr className="team__inner__row__col__line" />
						<p className="team__inner__row__text">
							10+ years of experience in digital marketing. Expertise in SEO, PPC, and content strategy
						</p>
					</div>
					<div className="team__inner__row">
						<div className='team__inner__row__col'>
							<div className="team__inner__row__col__flex">
								<img className='team__inner__row__col__flex__img' src={TeamImg6} alt="" />
								<div className="team__inner__row__col__flex__texts">
									<p className='team__inner__row__col__flex__texts__text'>Sarah Kim</p>
									<span className='team__inner__row__col__flex__texts__span'>Content Creator</span>
								</div>
							</div>
							<img src={TeamIn} alt="" />
						</div>
						<hr className="team__inner__row__col__line" />
						<p className="team__inner__row__text">
							10+ years of experience in digital marketing. Expertise in SEO, PPC, and content strategy
						</p>
					</div>
				</div>
				<button className='team__button'>
					See all team
				</button>
			</div>
		</section>
	)
}

export default Team
