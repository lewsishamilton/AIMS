import { HOME_INTRO } from "../seo/searchCopy";
import { useIsMobile } from "../hooks/useIsMobile";
import AdmissionsPopup from "../components/AdmissionsPopup";
import NewPosterPopup from "../components/NewPosterPopup";
import HomeDesktop from "./HomeDesktop";
import HomeMobile from "./HomeMobile";

function HeroPage() {
  const isMobile = useIsMobile();
  return (
    <>
      {/* The page's main heading, for screen readers and search engines; the visible design carries its own titles. */}
      <h1 className="sr-only">{HOME_INTRO.title}</h1>
      <AdmissionsPopup />
      <NewPosterPopup />
      {isMobile ? <HomeMobile /> : <HomeDesktop />}
    </>
  );
}

export default HeroPage;
