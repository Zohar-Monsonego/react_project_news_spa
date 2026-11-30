/* eslint-disable no-unused-vars -- delete this line when you start writing the code */
// Step 6: StoryDetails - the page of one story.
import styles from "./StoryDetails.module.css";
import default_image from "../../assets/default-news.svg";

/**
 * @param {object} props
 * @param {{ title: string, author: string, description: string, content: string, urlToImage: string|null }} props.story
 */
export default function StoryDetails({ story }) {
  return (
    <div className={styles.story_div}>
      <h1 className={styles.story_title}>{story.title}</h1>

      <span className={styles.story_author}>{story.author}</span>

      <img
        className={styles.story_img}
        src={story.urlToImage ?? default_image}
        alt="The image could not load"
      />

      <p className={styles.story_desc}>{story.description}</p>

      <p className={styles.story_content}>{story.content}</p>
    </div>
  );
}
