/* eslint-disable no-unused-vars -- delete this line when you start writing the code */
// Step 8: App - chooses which screen to show (Single Page Application, no router).
import { useState } from "react";
import styles from "./App.module.css";
import Navbar from "./components/Navbar/Navbar";
import NewsList from "./components/NewsList/NewsList";
import StoryDetails from "./components/StoryDetails/StoryDetails";
import CreateStory from "./components/CreateStory/CreateStory";

export default function App() {
  // TODO: useState for the current screen ("home" / "details" / "create")
  // TODO: useState for the selected story
  // TODO: always show <Navbar onNavigate={...} />
  // TODO: conditional rendering:
  //   "home"    -> <NewsList onSelectStory={...} />   (clicking a card: save the story + go to "details")
  //   "details" -> <StoryDetails story={selectedStory} />
  //   "create"  -> <CreateStory />

  const [currentScreen, setCurrentScreen] = useState("home");
  const [selectedStory, setSelectedStory] = useState(null);

  function onNavigate(current_screen) {
    setCurrentScreen(current_screen);
  }

  function onSelectedStory(selected_story) {
    setSelectedStory(selected_story);
    setCurrentScreen("details");
  }

  return (
    <>
      <Navbar onNavigate={onNavigate} />

      {currentScreen === "home" && <NewsList onSelectStory={onSelectedStory} />}
      {currentScreen === "details" && <StoryDetails story={selectedStory} />}
      {currentScreen === "create" && <CreateStory />}
    </>
  );
}
