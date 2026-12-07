import { Link } from "react-router-dom";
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
      <AdmissionsPopup />
      <NewPosterPopup />
      {isMobile ? <HomeMobile /> : <HomeDesktop />}
      <section className="mx-auto max-w-6xl px-5 py-10">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">{HOME_INTRO.title}</h1>
        <p className="mt-3 max-w-3xl text-slate-700 dark:text-slate-300">{HOME_INTRO.description}</p>
        <nav aria-label="Popular pages" className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
          {HOME_INTRO.links.map(({ name, path }) => (
            <Link key={path} to={path} className="text-blue-800 underline dark:text-blue-300">{name}</Link>
          ))}
        </nav>
      </section>
    </>
  );
}

export default HeroPage;
