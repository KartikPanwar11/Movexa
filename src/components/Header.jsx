import logoDark from "../assets/logo/movexa-dark.png";
import { signOut } from "firebase/auth";
import {auth} from "../utils/firebase"
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { useDispatch } from "react-redux";
import {addUser, removeUser} from "../utils/userSlice"
import purple from "../assets/pfp/purple.png"
import { toggleAiSearch } from "../utils/aiSlice";
import HeaderSearch from "./HeaderSearch";

const Header = ({ selectedLanguage, onLanguageChange }) => {

  const navigate = useNavigate();
  const location = useLocation();
  const user = useSelector((store)=>store.user);
  const showAiSearch = useSelector((store) => store.ai.showAiSearch);
  const dispatch = useDispatch();
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const handleSignOut = () =>{
    signOut(auth).then(() => {
    }).catch((error) => {
      navigate("/error")
    });
  }

    useEffect(()=>{
    const unsubscribe = 
    onAuthStateChanged(auth, async (user) => {

    const onLoginPage = window.location.pathname === "/";

    if (user) {
      // User is signed in
      await user.reload();
      const {uid,email,displayName, photoURL} = user;
      dispatch(addUser({ uid: uid, email: email, displayName: displayName, photoURL: photoURL }));
      if (onLoginPage) navigate("/browse");
    } else {
      // User is signed out
      dispatch(removeUser());
      if (!onLoginPage) navigate("/");
      }
    });

    return unsubscribe;
  }, []);

  const handleAiSearchClick = () => {
    // On Browse the button opens and closes AI search
    if (location.pathname === "/browse") {
      dispatch(toggleAiSearch());
      return;
    }
    // AI search lives on Browse, so open it and go there
    if (!showAiSearch) dispatch(toggleAiSearch());
    navigate("/browse");
  }

  const handleLogoClick = () => {
    // Close AI search so the logo always lands on the home view
    if (showAiSearch) dispatch(toggleAiSearch());
  }


  return (
    <div className="absolute inset-x-0 top-0 z-20 flex items-center justify-between px-6 py-6 sm:px-10 sm:py-8 lg:px-14">
      <Link to={user ? "/browse" : "/"} onClick={handleLogoClick} className="shrink-0">
        <img className="h-11 w-auto sm:h-14" 
          src={logoDark} 
          alt="Movexa home" />
      </Link>
      
      {user &&<div className="flex items-center gap-3 sm:gap-4">
        {showAiSearch && (
          <div className="relative">
            <select
              aria-label="Select language"
              value={selectedLanguage}
              onChange={(event) => onLanguageChange(event.target.value)}
              className="h-10 w-[86px] appearance-none rounded-full border border-white/25 bg-zinc-900/80 py-2 pl-3 pr-8 text-xs font-semibold text-white backdrop-blur-xl focus:outline-none focus:ring-2 focus:ring-violet-300/70 sm:w-[112px] sm:text-sm"
            >
              <option value="en">English</option>
              <option value="hi">हिन्दी</option>
              <option value="cn">中文</option>
              <option value="es">Español</option>
            </select>
            <svg
              aria-hidden="true"
              className="pointer-events-none absolute right-4 top-1/2 h-3 w-3 -translate-y-1/2 text-white/70"
              viewBox="0 0 16 16"
              fill="none"
            >
              <path d="m4 6 4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        )}
        <HeaderSearch />
        <button
          className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full border border-white/35 bg-white/15 px-4 py-2 text-xs font-semibold text-white shadow-[inset_0_1px_1px_rgb(255_255_255_/_0.45),0_8px_30px_rgb(0_0_0_/_0.25)] backdrop-blur-xl transition duration-300 hover:border-white/60 hover:bg-white/25 hover:shadow-[inset_0_1px_1px_rgb(255_255_255_/_0.65),0_10px_35px_rgb(0_0_0_/_0.35)] focus:outline-none focus:ring-2 focus:ring-white/70 focus:ring-offset-2 focus:ring-offset-zinc-900 sm:px-4 sm:py-2.5 sm:text-sm"
        onClick={handleAiSearchClick}
        >
          <span className="absolute inset-x-3 top-0 h-px bg-gradient-to-r from-transparent via-white/80 to-transparent" />
          <span className="absolute -inset-y-8 -left-1/2 w-1/3 -skew-x-12 bg-white/25 blur-md transition-transform duration-700 group-hover:translate-x-[500%]" />
          <svg
            aria-hidden="true"
            className="relative left-[-1px] top-[1px] h-4 w-4 shrink-0 text-violet-200"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M12 2.5 14.1 9.9 21.5 12l-7.4 2.1L12 21.5l-2.1-7.4L2.5 12l7.4-2.1L12 2.5Z" />
            <path d="m19 2 .7 2.3L22 5l-2.3.7L19 8l-.7-2.3L16 5l2.3-.7L19 2Z" />
          </svg>
          Ask AI
        </button>
        <div
          className="group/profile relative"
          onMouseEnter={() => setShowProfileMenu(true)}
          onMouseLeave={() => setShowProfileMenu(false)}
        >
          <button
            onClick={() => setShowProfileMenu(!showProfileMenu)}
            aria-expanded={showProfileMenu}
            aria-label="Open profile menu"
            className="rounded-xl border border-white/25 bg-white/10 p-1 shadow-[0_8px_24px_rgb(0_0_0_/_0.3)] backdrop-blur-md transition duration-300 hover:border-white/50 hover:bg-white/20 hover:shadow-[0_10px_28px_rgb(0_0_0_/_0.4)] focus:outline-none focus:ring-2 focus:ring-violet-300/80 focus:ring-offset-2 focus:ring-offset-zinc-950"
          >
            <img
              className="h-9 w-9 rounded-lg object-cover sm:h-10 sm:w-10"
              src={purple}
              alt="Profile picture"
            />
          </button>
          {showProfileMenu && (
            <div className="absolute right-0 top-full w-36 pt-3">
              <button
                onClick={handleSignOut}
                className="group relative inline-flex w-full items-center gap-3 overflow-hidden rounded-xl border border-white/20 bg-zinc-900/80 px-3 py-2.5 text-left text-xs font-semibold text-white shadow-[0_12px_30px_rgb(0_0_0_/_0.35)] backdrop-blur-xl transition duration-300 hover:border-violet-300/50 hover:bg-zinc-800/90 focus:outline-none focus:ring-2 focus:ring-violet-300/70"
              >
                <span className="absolute inset-x-3 top-0 h-px bg-gradient-to-r from-transparent via-violet-200/80 to-transparent" />
                <svg aria-hidden="true" className="h-4 w-4 text-violet-200" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6A2.25 2.25 0 0 0 5.25 5.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15M12 12h9m0 0-3-3m3 3-3 3" />
                </svg>
                Sign Out
              </button>
            </div>
          )}
        </div>
      </div>}
    </div>

  )
}

export default Header