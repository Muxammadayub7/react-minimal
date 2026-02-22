import '../../assets/styles/key.css'
 import KeyImg1 from "../../assets/images/keyy/key__img__1.svg";
import KeyImg2 from "../../assets/images/keyy/key__img__2.svg";
import KeyImg3 from "../../assets/images/keyy/key__img__3.svg";
import KeyImg4 from "../../assets/images/keyy/key__img__4.svg";
import KeyImg5 from "../../assets/images/keyy/key__img__5.svg";
import KeyImg6 from "../../assets/images/keyy/key__img__6.svg";

function Key() {
  const key = [
    { id: 1, img: KeyImg1 },
    { id: 2, img: KeyImg2 },
    { id: 3, img: KeyImg3 },
    { id: 4, img: KeyImg4 },
    { id: 5, img: KeyImg5 },
    { id: 6, img: KeyImg6 },
  ];

  return (
    <section className="key">
      <div className='key__container container'>
				<div className='key__inner'>		
        {key.map((item) => (
          <img className='key__img' key={item.id} src={item.img} alt="" />
        ))}
				</div>
      </div>
    </section>
  );
}

export default Key;
