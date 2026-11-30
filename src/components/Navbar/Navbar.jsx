// Step 8: Navbar - shown on every screen.
import styles from "./Navbar.module.css";

/**
 * @param {object} props
 * @param {(screen: string) => void} props.onNavigate - call it with the screen to show ("home" / "create")
 */
export default function Navbar({ onNavigate }) {
  return (
    <>
      <nav className={styles.navbar}>
        <h1 className={styles.pulse_title}>PULSE</h1>
        <h1 className={styles.news_title}>NEWS</h1>

        <button className={styles.home_btn} onClick={() => onNavigate("home")}>
          HOME
        </button>
        <button
          className={styles.create_story_btn}
          onClick={() => onNavigate("create")}
        >
          CREATE STORY
        </button>
      </nav>
    </>
  );
}
