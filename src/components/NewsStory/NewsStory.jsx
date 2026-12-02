// Step 4: NewsStory - the card of one story.
import styles from "./NewsStory.module.css";
import default_image from "../../assets/default-news.svg";

/**
 * @param {object} props
 * @param {string} props.author     - the writer or the source of the story
 * @param {string} props.title      - the title
 * @param {string|null} props.urlToImage - the image (null -> show the default image src/assets/default-news.svg)
 * @param {() => void} props.onClick - call it when the card is clicked
 */
export default function NewsStory({ author, title, urlToImage, onClick }) {
  return (
    <div className={styles.card} onClick={onClick}>
      <img
        className={styles.card_img}
        src={urlToImage ?? default_image}
        alt="The image could not load"
      />

      <p className={styles.card_title}>{title}</p>

      <span className={styles.author_card}>{`by ${author}`}</span>
    </div>
  );
}
