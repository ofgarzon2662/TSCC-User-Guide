import React, {useEffect, useState} from "react";
import Layout from "@theme/Layout";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import {useLocation} from "@docusaurus/router";
import {searchByWorker} from "@easyops-cn/docusaurus-search-local/dist/client/client/theme/searchByWorker";
import {SearchDocumentType} from "@easyops-cn/docusaurus-search-local/dist/client/shared/interfaces";
import DocumentLink from "../../components/DocumentLink";

export default function SearchPage() {
  const {siteConfig: {baseUrl}} = useDocusaurusContext();
  const {search} = useLocation();
  const query = new URLSearchParams(search).get("q")?.trim() || "";
  const [response, setResponse] = useState(null);
  useEffect(() => {
    if (!query) return undefined;
    let active = true;
    searchByWorker(baseUrl, "", query, 100).then(
      results => { if (active) setResponse({query, results}); },
      () => { if (active) setResponse({query, error: true}); },
    );
    return () => { active = false; };
  }, [query, baseUrl]);
  const title = query ? `Search results for “${query}”` : "Search documentation";
  const ready = response?.query === query;
  return (
    <Layout title={title} noIndex>
      <div className="container margin-vert--lg">
        <h1>{title}</h1>
        <p role="status">{!query ? "Enter a topic in the search box." : !ready ? "Searching…" :
          response.error ? "Search could not load. Please try again." :
          response.results.length ? `${response.results.length} results` : "No matching passages found."}</p>
        {query && ready && response.results?.map(({document, page, type, tokens}) => {
          const passage = type === SearchDocumentType.Content || type === SearchDocumentType.Description;
          const label = passage ? document.s || page?.t : document.t;
          const params = new URLSearchParams();
          for (const token of tokens) params.append("_highlight", token);
          return (
            <article key={document.i} className="margin-bottom--lg">
              {page?.t && page.t !== label && <p>{page.t}</p>}
              <h2><DocumentLink href={document.u + "?" + params + (document.h || "")}>{label}</DocumentLink></h2>
              {passage && <p>{document.t.length > 260 ? document.t.slice(0, 260) + "…" : document.t}</p>}
            </article>
          );
        })}
      </div>
    </Layout>
  );
}
