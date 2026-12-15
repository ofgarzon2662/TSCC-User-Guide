import React from "react";
import useBaseUrl from "@docusaurus/useBaseUrl";
import {ThemeClassNames, useThemeConfig} from "@docusaurus/theme-common";
import styles from "./styles.module.css";

// Match the footer at https://www.sdsc.edu/systems/tscc/user_guide.html.
const socialLinks = [
  ["Facebook", "facebook-circle", "https://www.facebook.com/SanDiegoSupercomputerCenter"],
  ["Twitter/X", "twitter", "https://twitter.com/SDSC_UCSD"],
  ["Instagram", "instagram", "https://www.instagram.com/sdsc_ucsd/"],
  ["LinkedIn", "linkedin-square", "https://www.linkedin.com/company/san-diego-supercomputer-center"],
  ["Flickr", "flickr-square", "https://www.flickr.com/photos/75819710@N05/"],
  ["YouTube", "youtube", "https://www.youtube.com/SanDiegoSupercomputerCenter"],
];

export default function Footer() {
  const {footer} = useThemeConfig();
  const brand = useBaseUrl("/img/brand/");
  return (
    <footer className={ThemeClassNames.layout.footer.container}>
      <div className={styles.navy}>
        <nav className={styles.services} aria-label="SDSC services">
          <a href="https://www.sdsc.edu/support/data_center_status.html">Data Center Status</a>
          <a href="https://www.sdsc.edu/support/index.html">Support</a>
          <a href="https://www.sdsc.edu/about/business_office/index.html">Business Office</a>
          <a href="https://www.sdsc.edu/cgi-bin/staff_dir.cgi">Staff Directory</a>
          <a href="https://www.sdsc.edu/contact.html">Contact Us</a>
        </nav>
        <nav className={styles.social} aria-label="SDSC social media">
          {socialLinks.map(([name, icon, href]) => (
            <a href={href} key={name} aria-label={name} title={name}>
              <svg width="28" height="28" aria-hidden="true" fill="currentColor">
                <use href={`${brand}social.svg#${icon}`} />
              </svg>
            </a>
          ))}
        </nav>
        <a className={styles.news} href="https://www.sdsc.edu/news/subscribe.html">Sign up for news</a>
        {footer.links.map(({title, items}) => (
          <nav className={styles.resources} key={title} aria-label={title}>
            {items.map(({label, href}) => <a href={href} key={href}>{label}</a>)}
          </nav>
        ))}
      </div>
      <div className={styles.sand}>
        <div>
          <img src={brand + "sdsc-alt-logo.svg"} width="180" height="68" alt="" />
          <address>
            <strong>San Diego Supercomputer Center</strong>
            9836 Hopkins Drive, MC 0505 | La Jolla, CA 92093-0505<br />
            (858) 534-5000 | (858) 534-5152 fax
          </address>
          <nav className={styles.legal} aria-label="SDSC policies and site map">
            <a href="https://www.sdsc.edu/terms_of_use.html">Terms of Use</a>
            <a href="https://www.sdsc.edu/privacy_policy.html">Privacy Policy</a>
            <a href="https://www.sdsc.edu/sitemap.html">Site Map</a>
          </nav>
          {footer.copyright}
        </div>
        <a className={styles.give} href="https://giveto.ucsd.edu/giving/home/add-gift">Give to SDSC</a>
        <a className={styles.campus} href="https://ucsd.edu/">
          <img src={brand + "ucsd-logo.svg"} width="132" height="25" alt="UC San Diego" />
        </a>
      </div>
    </footer>
  );
}
