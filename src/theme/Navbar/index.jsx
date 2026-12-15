import React, {useEffect, useRef} from "react";
import useBaseUrl from "@docusaurus/useBaseUrl";
import {useLocation} from "@docusaurus/router";
import NavbarColorModeToggle from "@theme/Navbar/ColorModeToggle";
import SearchBar from "@theme/SearchBar";
import DocumentLink from "../../components/DocumentLink";
import styles from "./documents.module.css";

const documents = [
  ["", "User Guide"], ["condo/", "Condo"], ["hotel/", "Hotel"],
  ["nist-800-171/", <>NIST<span className={styles.standard}> 800-171</span></>],
];

export default function BrandedNavbar() {
  const base = useBaseUrl("/");
  const {pathname} = useLocation();
  const sdsc = useBaseUrl("/img/brand/sdsc-wordmark.svg");
  const hsdsc = useBaseUrl("/img/brand/ucsd-hsdsc-logo.svg");
  const header = useRef(null);

  useEffect(() => {
    const root = document.documentElement;
    const bar = header.current;
    const brand = bar.querySelector(".tscc-masthead");
    // The marks and controls wrap at different widths. Reserve the actual
    // space they occupy, including after a font load or zoom change.
    function measure() {
      // At extreme zoom, allow only the branding row to scroll away if
      // pinning it would leave less than 8rem for the outline and article.
      const room = window.innerHeight - bar.offsetHeight;
      const lift = room < 8 * parseFloat(getComputedStyle(root).fontSize) ? brand.offsetHeight : 0;
      bar.style.top = `${-lift}px`;
      root.style.setProperty("--guide-sticky-offset", `${bar.offsetHeight - lift}px`);
    }
    measure();
    const sizes = new ResizeObserver(measure);
    sizes.observe(bar);
    window.addEventListener("resize", measure);
    // The browser can follow the initial fragment before React measures the
    // pinned rows. Re-align that first target once the page fonts settle.
    const fragment = window.location.hash;
    const target = fragment && document.getElementById(fragment.slice(1));
    let mounted = true;
    if (target && target.closest(".guide-section")) {
      document.fonts.ready.then(() => {
        if (!mounted || window.location.hash !== fragment) return;
        measure();
        target.scrollIntoView({block: "start", behavior: "instant"});
      });
    }
    return () => {
      mounted = false;
      sizes.disconnect();
      window.removeEventListener("resize", measure);
      bar.style.removeProperty("top");
      root.style.removeProperty("--guide-sticky-offset");
    };
  }, [pathname]);

  function backToTop() {
    const contents = document.querySelector(".guide-contents-mobile");
    if (contents) contents.open = false;
    window.scrollTo({top: 0, behavior: "instant"});
    if (window.location.hash) window.location.hash = "";
    const heading = document.querySelector("main h1");
    if (heading) {
      heading.tabIndex = -1;
      heading.focus({preventScroll: true});
    }
  }

  return (
    <header ref={header} className={styles.header}>
      <div className="tscc-masthead">
        <a href="https://www.sdsc.edu/">
          <img src={sdsc} width="225" height="41" alt="San Diego Supercomputer Center" />
        </a>
        <a href="https://hsdsc.ucsd.edu/">
          <img src={hsdsc} width="160" height="42" alt="UC San Diego Halıcıoğlu School of Data Science and Computing" />
        </a>
      </div>
      <div className={styles.toolbar}>
        <nav className={styles.documents} aria-label="TSCC documents">
          {documents.map(([path, title]) => {
            const href = base + path;
            const label = <span><span className={styles.prefix}>TSCC </span>{title}</span>;
            return pathname.replace(/\/$/, "") === href.replace(/\/$/, "")
              ? <span aria-current="page" key={path}>{label}</span>
              : <DocumentLink href={href} key={path}>{label}</DocumentLink>;
          })}
        </nav>
        <nav className={styles.tools} aria-label="Main">
          <SearchBar />
          <NavbarColorModeToggle />
          <button className={styles.back} type="button" onClick={backToTop} title="Back to top" aria-label="Back to top">
            <span aria-hidden="true">↑</span>
            <span className={styles.backLabel}>Back to top</span>
          </button>
        </nav>
      </div>
    </header>
  );
}
