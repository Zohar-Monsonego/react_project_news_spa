// Step 7: CreateStory - a form to add a story by hand.
import styles from "./CreateStory.module.css";
import { useContext, useRef, useState } from "react";
import { NewsContext } from "../../context/NewsContext";

export default function CreateStory() {
  const { addStory } = useContext(NewsContext);
  const [is_story_added, setIsStoryAdded] = useState(false);

  //useRef to every field
  const title_ref = useRef(null);
  const author_ref = useRef(null);
  const description_ref = useRef(null);
  const content_ref = useRef(null);
  const image_ref = useRef(null);

  //the object where we save the inputs of the new story

  function handleSubmit(event) {
    event.preventDefault();

    const author = author_ref.current.value;
    const title = title_ref.current.value;
    const description = description_ref.current.value;
    const content = content_ref.current.value;
    const urlToImage = image_ref.current.files[0];

    const story_obj = {
      id: crypto.randomUUID(),
      author: author,
      title: title,
      description: description,
      content: content,
      urlToImage: urlToImage ? URL.createObjectURL(urlToImage) : null,
    };

    addStory(story_obj);
    setIsStoryAdded(true);

    //clearing the fields
    author_ref.current.value = "";
    title_ref.current.value = "";
    description_ref.current.value = "";
    content_ref.current.value = "";
    image_ref.current.value = "";

    //make the focus on the title field
    title_ref.current.focus();
  }
  return (
    <>
      <div className={styles.create_story_page}>
        <div className={styles.create_story_title}>
          <h1 className={styles.title}>CREATE A STORY</h1>
        </div>

        {is_story_added && (
          <p className={styles.successfull_message}>
            ✓ Story created successfully!
          </p>
        )}
        <form className={styles.form} onSubmit={handleSubmit}>
          <label htmlFor="title" className={styles.inputs_labels}>
            TITLE
          </label>
          <input
            id="title"
            type="text"
            ref={title_ref}
            className={styles.title_input}
            placeholder="A strong headline"
            onChange={() => setIsStoryAdded(false)}
          />

          <label htmlFor="author" className={styles.inputs_labels}>
            AUTHOR
          </label>
          <input
            id="author"
            type="text"
            ref={author_ref}
            className={styles.author_input}
            placeholder="Who wrote it?"
            onChange={() => setIsStoryAdded(false)}
          />

          <label htmlFor="description" className={styles.inputs_labels}>
            DESCRIPTION
          </label>
          <input
            id="description"
            type="text"
            ref={description_ref}
            className={styles.description_input}
            placeholder="One or two sentences"
            onChange={() => setIsStoryAdded(false)}
          />

          <label htmlFor="content" className={styles.inputs_labels}>
            CONTENT
          </label>
          <textarea
            id="content"
            ref={content_ref}
            className={styles.content_input}
            placeholder="The full story"
            onChange={() => setIsStoryAdded(false)}
          />

          <label htmlFor="image" className={styles.inputs_labels}>
            IMAGE
          </label>
          <input
            id="image"
            type="file"
            ref={image_ref}
            className={styles.image_input}
            onChange={() => setIsStoryAdded(false)}
          />

          <button className={styles.submit_button} type="submit">
            Publish
          </button>
        </form>
      </div>
    </>
  );
}
