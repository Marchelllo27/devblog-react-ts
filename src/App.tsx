import { Route, Routes } from "react-router-dom";
//Components
import MainNavigation from "./shared/components/MainNavigation/MainNavigation";
import HomePage from "./home/page/HomePage";
import Blogs from "./Blogs/page/Blogs";
import Auth from "./Auth/page/Auth";
import NotFoundPage from "./404/page/NotFoundPage";
function App() {
  return (
    <>
      <MainNavigation />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="blogs" element={<Blogs />} />
          <Route path="auth" element={<Auth />} />
          {/* if url not match any route */}
          <Route path="*" element={<NotFoundPage />}></Route>{" "}
        </Routes>
      </main>
    </>
  );
}

export default App;
