import React from "react";
import {useLocation} from "@docusaurus/router";
import IconExternalLink from "@theme/Icon/ExternalLink";

export default function DocumentLink({href, children, ...props}) {
  const {pathname} = useLocation();
  const destination = href.split(/[?#]/)[0];
  const samePage = !destination || destination.replace(/\/$/, "") === pathname.replace(/\/$/, "");
  return (
    <a href={href} {...props} target={samePage ? undefined : "_blank"} rel={samePage ? undefined : "noopener"}>
      {children}{!samePage && <IconExternalLink />}
    </a>
  );
}
