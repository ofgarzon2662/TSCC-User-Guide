import React from "react";
import useBaseUrl from "@docusaurus/useBaseUrl";
import {useLocation} from "@docusaurus/router";
import NavbarColorModeToggle from "@theme/Navbar/ColorModeToggle";
import SearchBar from "@theme/SearchBar";
import DocumentLink from "../../components/DocumentLink";
import styles from "./documents.module.css";

const documents = [
  ["", "User Guide"], ["condo/", "Condo"], ["hotel/", "Hotel"],
  ["nist-800-171/", "NIST 800-171"],
];

export default function BrandedNavbar() {
  const base = useBaseUrl("/");
  const {pathname} = useLocation();
  const sdsc = useBaseUrl("/img/brand/sdsc-wordmark.svg");
  const hsdsc = useBaseUrl("/img/brand/ucsd-hsdsc-logo.svg");

  return (
    <>
      <header className="tscc-masthead">
        <a href="https://www.sdsc.edu/">
          <img src={sdsc} width="225" height="41" alt="San Diego Supercomputer Center" />
        </a>
        <a href="https://hsdsc.ucsd.edu/">
          <img src={hsdsc} width="160" height="42" alt="UC San Diego Halıcıoğlu School of Data Science and Computing" />
        </a>
      </header>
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
        </nav>
      </div>
    </>
  );
}
