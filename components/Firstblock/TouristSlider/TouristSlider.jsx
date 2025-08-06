import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import styles from "./TouristSlider.module.scss";

const slides = [
  {
    title: "Munnar",
    description: "Munnar is a stunning hill station nestled in the Western Ghats of Kerala, known for its sprawling tea plantations, misty mountains, and refreshing cool climate. Located at around 1,600 meters above sea level, Munnar was once the summer resort of the British rulers. Visitors are enchanted by the picturesque valleys, rolling hills, waterfalls, and rare flora and fauna like the Neelakurinji flowers that bloom once every 12 years.",
    image: "/assets/munnar 1.jpeg",
  },
  {
    title: "Wayanad",
    description: "Wayanad is a nature lover’s paradise in northern Kerala, famous for its dense forests, spice plantations, and stunning waterfalls. It offers a mix of adventure and tranquility, with opportunities for trekking, caving, and wildlife spotting. Wayanad also has a deep cultural history, home to several tribal communities and ancient Jain temples.",
    image: "/assets/wayanad 1.jpg",
  },
  {
    title: "Alleppey",
    description: "Alleppey is the heart of Kerala’s backwater tourism, with a vast network of canals, lagoons, and houseboat cruises. It’s the perfect destination for relaxing amid serene waters and lush coconut groves. The city is also home to traditional coir industries and hosts the famous Nehru Trophy Boat Race each year.",
    image: "/assets/alapye 1.jpeg",
  },
];

export default function TouristSlider() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const current = slides[index];

  return (
    <div className={styles.sliderContainer}>
      <div className={styles.imageBox}>
        <AnimatePresence mode="wait">
          <motion.div
            key={current.image}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className={styles.imageWrapper}
          >
            <Image src={current.image} alt={current.title} layout="fill" objectFit="cover" />
          </motion.div>
        </AnimatePresence>
      </div>

      <motion.div
        className={styles.description}
        key={current.title}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h2>{current.title}</h2>
        <p>{current.description}</p>
      </motion.div>
    </div>
  );
}
