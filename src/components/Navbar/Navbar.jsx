// Step 8: Navbar - shown on every screen.
import styles from "./Navbar.module.css";

/**
 * @param {object} props
 * @param {(screen: string) => void} props.onNavigate - call it with the screen to show ("home" / "create")
 */
export default function Navbar({ onNavigate }) {
  const today_date = new Date();

  const formatted_date = today_date.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <>
      <div className={styles.all_navbar}>
        <nav className={styles.navbar}>
          <h1 className={styles.pulse_title}>PULSE</h1>
          <h1 className={styles.news_title}>NEWS</h1>

          <div className={styles.buttons}>
            <button
              className={styles.home_btn}
              onClick={() => onNavigate("home")}
            >
              HOME
            </button>
            <button
              className={styles.create_story_btn}
              onClick={() => onNavigate("create")}
            >
              CREATE STORY
            </button>
          </div>
        </nav>

        <div className={styles.red_line_navbar}>
          <div className={styles.live}>LIVE</div>
          <p className={styles.headline_p}>Top headlines</p>
          <span className={styles.dot}>.</span>
          <p className={styles.date_p}>{formatted_date}</p>
        </div>
      </div>
    </>
  );
}
