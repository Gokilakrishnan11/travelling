import Image from "next/image";
import Slider from "react-slick";
import styles from "./Firstblock.module.scss";

export default function Firstblock() {
  const bannerImages = [
    "/assets/banner1.jpg",
    "/assets/athirapally-falls-kerala-1024x525.webp",
    "/assets/Varkala-Beach.jpg",
    "/assets/Ashtamudi.jpg",
  ];

  const touristSpots = [
    {
      title: "Munnar",
      description: "Lush green tea plantations and misty hills.",
      image: "/assets/munnar 2.jpeg",
    },
    {
      title: "Alleppey",
      description: "Famous for serene backwaters and houseboats.",
      image: "/assets/alpye 3.jpg",
    },
    {
      title: "Wayanad",
      description: "Enchanting waterfalls and forest reserves.",
      image: "/assets/wyaand3.jpeg"
    },
  ];

  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3500,
    arrows: false,
  };

  return (
    <div className={styles.container}>
      {/* Banner Slider */}
      <div className={styles.banner}>
        <Slider {...sliderSettings}>
          {bannerImages.map((img, i) => (
            <div key={i} className={styles.slide}>
              <Image
                src={img}
                alt={`Banner ${i + 1}`}
                layout="fill"
                objectFit="cover"
              />
              <div className={styles.bannerText}>
                <h3>Explore Kerala</h3>
              </div>
            </div>
          ))}
        </Slider>
      </div>

      {/* Tourist Cards */}
      <div className={styles.cards}>
        {touristSpots.map((spot, index) => (
          <div className={styles.card} key={index}>
            <div className={styles.imageWrapper}>
              <Image
                src={spot.image}

                alt={spot.title}
                layout="fill"
                objectFit="cover"
              />
            </div>
            <div className={styles.cardContent}>
              <h2>{spot.title}</h2>
              <p>{spot.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
