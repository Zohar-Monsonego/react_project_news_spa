// Step 5: NewsList - the list of all the stories (the home screen).
import styles from "./NewsList.module.css";
import { useContext } from "react";
import { NewsContext } from "../../context/NewsContext.js";
import NewsStory from "../NewsStory/NewsStory.jsx";

/**
 * Reads { stories, loading } with useContext(NewsContext).
 * @param {object} props
 * @param {(story: object) => void} props.onSelectStory - call it with the story whose card was clicked
 */
export default function NewsList({ onSelectStory }) {
  const { stories, loading } = useContext(NewsContext);
  return (
    <>
      <div className={styles.title_div}>
        <h1 className={styles.title}>TOP STORIES</h1>
      </div>

      {loading ? (
        <p className={styles.loading_p}>Loading...</p>
      ) : (
        <div className={styles.stories_container}>
          {stories.map((story) => {
            return (
              <NewsStory
                key={story.id ?? story.url}
                author={story.author}
                title={story.title}
                urlToImage={story.urlToImage}
                onClick={() => onSelectStory(story)}
              />
            );
          })}
        </div>
      )}
    </>
  );
}
