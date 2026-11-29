import { useState } from "react";
import { Outlet, ScrollRestoration } from "react-router-dom";
import Loader from "../components/Loader";
import ScrollTop from "../components/ScrollTop";

// Har page ke saath: Loader (sirf pehli baar), scroll-to-top arrow
// Header aur Footer har page ka apna hai (Landing aur Home ke alag hain)
function MainLayout() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      {loading && <Loader onDone={() => setLoading(false)} />}
      <ScrollRestoration />
      <Outlet context={{ loading }} />
      <ScrollTop />
    </>
  );
}

export default MainLayout;
