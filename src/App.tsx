import { Route, Routes } from "react-router-dom";

// Redux
import { useAppSelector } from "./hooks/redux";

//Components
import MainNavigation from "./shared/components/MainNavigation/MainNavigation";
import HomePage from "./home/page/HomePage";
import Blogs from "./Blogs/page/Blogs";
import Login from "./Auth/page/Login";
import NotFoundPage from "./404/page/NotFoundPage";
import Signup from "./Auth/page/Signup";
import Contact from "./dummy-pages/Contact";
import Support from "./dummy-pages/Support";
import SingleBlog from "./Blogs/page/SingleBlog";
import NotificationBar from "./shared/UIElements/Notification-bar";

function App() {
  const showNotificationBar = useAppSelector(state => state.ui.showNotificationBar);
  const textNotificationBar = useAppSelector(state => state.ui.text);

  return (
    <>
      <MainNavigation />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="blogs/*" element={<Blogs />} />
          <Route path="blogs/:id" element={<SingleBlog />} />
          <Route path="login" element={<Login />} />
          <Route path="signup" element={<Signup />} />
          <Route path="contact" element={<Contact />} />
          <Route path="support" element={<Support />} />
          {/* if url not match any route */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <footer>Copyright&copy; 2022</footer>
      <NotificationBar open={showNotificationBar} text={textNotificationBar} />
    </>
  );
}

export default App;
