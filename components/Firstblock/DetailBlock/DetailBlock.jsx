import Image from "next/image";
import styles from "./DetailBlock.module.scss";
import { motion } from "framer-motion";

const destinations = [
  {
    title: "Munnar",
    description: "Munnar is a town in the Western Ghats known for its lush green tea gardens, misty hills, Eravikulam National Park, and Anamudi Peak. Perfect for nature lovers and trekkers.",
    image: "/assets/munnar 2.jpeg",
  },
  {
    title: "Alleppey",
    description: "Alleppey, also called Alappuzha, is famous for houseboat cruises along the rustic Kerala backwaters. You’ll experience calm waters, palm trees, and delicious local food.",
    image: "/assets/alpye 3.jpg",
  },
  {
    title: "Wayanad",
    description: "Wayanad is a green paradise nestled among the mountains. It features waterfalls, caves, wildlife sanctuaries, and rich tribal heritage.",
    image: "/assets/wyaand3.jpeg",
  },
];

export default function DetailBlock() {
  return (
    <div className={styles.detailContainer}>
      {destinations.map((place, index) => (
        <motion.div
          className={styles.detailCard}
          key={index}
          initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <div className={styles.imageBox}>
            <Image src={place.image} alt={place.title} layout="fill" objectFit="cover" />
          </div>
          <div className={styles.textBox}>
            <h2>{place.title}</h2>
            <p>{place.description}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
