import React from "react";
import useBaseUrl from "@docusaurus/useBaseUrl";
import Navbar from "@theme-original/Navbar";

import {useLocation} from "@docusaurus/router";
import DocumentLink from "../../components/DocumentLink";
import styles from "./documents.module.css";

const documents = [
  ["", "TSCC User Guide"], ["condo/", "TSCC Condo"], ["hotel/", "TSCC Hotel"],
  ["nist-800-171/", "TSCC NIST 800-171"],
];

export default function BrandedNavbar(props) {
  const base = useBaseUrl("/");
  const {pathname} = useLocation();
  const sdsc = useBaseUrl("/img/brand/sdsc-wordmark.svg");
  const hsdsc = useBaseUrl("/img/brand/ucsd-hsdsc-logo.svg");
  return (
    <>
      <header className="tscc-masthead">
        <a href="https://www.sdsc.edu/">
          <img src={sdsc} width="220" height="40" alt="San Diego Supercomputer Center" />
        </a>
        <a href="https://hsdsc.ucsd.edu/">
          <img src={hsdsc} width="208" height="55" alt="UC San Diego Halıcıoğlu School of Data Science and Computing" />
        </a>
      </header>
      <Navbar {...props} />
      <nav className={styles.documents} aria-label="TSCC documents">
        {documents.map(([path, title]) => {
          const href = base + path;
          return pathname.replace(/\/$/, "") === href.replace(/\/$/, "")
            ? <span aria-current="page" key={path}>{title}</span>
            : <DocumentLink href={href} key={path}>{title}</DocumentLink>;
        })}
      </nav>
    </>
  );
}
