import '../../assets/styles/contact.css'
import ContactLogo from '../../assets/images/contact/contact.png'
function Concact() {
	return (
		<section className='contact'>
				<div className='contact__container container'>
					<div className='contact__inner'>
						<div className='contact__flex'>
							<p className="contact__flex__text"><div className='contact__flex__text__box'></div>Say Hi</p>
							<p className="contact__flex__text"><div className='contact__flex__text__box'></div>Get a Quote</p>
						</div>
						<form action="" className='contact__form'>
							<label className='contact__form__label'>Name</label>
							<input className='contact__form__input' type="text" placeholder='Name' required />
							<label className='contact__form__label'>Email*</label>
							<input className='contact__form__input' type="text" placeholder='Email' required />
							<label className='contact__form__label'>Message*</label>
							<input className='contact__form__input' type="text" placeholder='Message' required />
						</form>
						<button className='contact__button'>
							Send Message
						</button>
					</div>
					<img src={ContactLogo} alt="" className="contact__img" />
				</div>
		</section>		
	)
}

export default Concact
