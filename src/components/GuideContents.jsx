import React, {useEffect, useMemo, useRef, useState} from "react";

function buildOutline(headings) {
  const root = {children: [], level: 0};
  const stack = [root];
  const byId = new Map();
  for (const heading of headings) {
    while (stack.length > 1 && stack.at(-1).level >= heading.level) stack.pop();
    const parent = stack.at(-1);
    const node = {...heading, children: [], parent};
    parent.children.push(node);
    byId.set(node.id, node);
    stack.push(node);
  }
  return {roots: root.children, byId};
}

function Branch({nodes, expanded, active, toggle, select}) {
  return <ul>{nodes.map(node => <li key={node.id}>
    <div className="outline-row">
      {node.children.length > 0 && <button type="button"
        aria-label={`${expanded.has(node.id) ? "Collapse" : "Expand"} ${node.title}`}
        aria-expanded={expanded.has(node.id)} onClick={() => toggle(node.id)}>
        <span aria-hidden="true" className="outline-chevron" />
      </button>}
      <a href={`#${node.id}`} aria-current={active === node.id ? "location" : undefined}
        aria-label={active === node.id ? `${node.title}, current section` : undefined}
        onClick={event => select(event, node.id)}>{node.title}</a>
    </div>
    {expanded.has(node.id) && node.children.length > 0 &&
      <Branch nodes={node.children} {...{expanded, active, toggle, select}} />}
  </li>)}</ul>;
}

export default function GuideContents({headings}) {
  const {roots, byId} = useMemo(() => buildOutline(headings), [headings]);
  const [active, setActive] = useState("");
  const [expanded, setExpanded] = useState(new Set());
  const mobile = useRef(null);

  useEffect(() => {
    const elements = headings.map(({id}) => document.getElementById(id)).filter(Boolean);
    let frame = 0;
    function reveal(id) {
      const node = byId.get(id);
      setActive(node?.id || "");
      if (!node) return;
      setExpanded(previous => {
        const next = new Set(previous);
        for (let p = node.parent; p?.id; p = p.parent) next.add(p.id);
        return next.size === previous.size ? previous : next;
      });
    }
    function syncAddress() {
      let id;
      try { id = decodeURIComponent(window.location.hash.slice(1)); } catch { return; }
      if (id && !byId.has(id)) {
        const anchor = document.getElementById(id);
        const followingHeading = anchor && elements.find(el => anchor.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING);
        if (followingHeading) id = followingHeading.id;
      }
      reveal(id);
    }
    function syncScroll() {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const first = elements[0];
        if (!first) return;
        const pinned = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
        const top = pinned + parseFloat(getComputedStyle(first).scrollMarginTop) + 2;
        // Near the end of a short page the selected heading cannot always
        // align to the sticky header. Keep that visible deep link selected.
        const target = elements.find(el => "#" + el.id === window.location.hash);
        const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
        if (target && atBottom && target.getBoundingClientRect().top >= top) {
          setActive(target.id);
          return;
        }
        const current = elements.findLast(el => el.getBoundingClientRect().top <= top);
        if (current) setActive(current.id);
        else setActive("");
      });
    }
    syncAddress();
    window.addEventListener("hashchange", syncAddress);
    window.addEventListener("popstate", syncAddress);
    window.addEventListener("scroll", syncScroll, {passive: true});
    return () => {
      window.removeEventListener("hashchange", syncAddress);
      window.removeEventListener("popstate", syncAddress);
      window.removeEventListener("scroll", syncScroll);
      cancelAnimationFrame(frame);
    };
  }, [headings, byId]);

  function toggle(id) {
    setExpanded(previous => {
      const next = new Set(previous);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function select(event, id) {
    if (event.ctrlKey || event.altKey || event.metaKey || event.shiftKey || event.button !== 0) return;
    if (mobile.current) mobile.current.open = false;
    const heading = document.getElementById(id);
    if (heading) {
      heading.tabIndex = -1;
      heading.focus({preventScroll: true});
    }
    setActive(id);
  }

  function closeOnExit({currentTarget, relatedTarget}) {
    // Keep the tree open between its controls, but never cover the next
    // link when the reader tabs out in either direction.
    if (relatedTarget && !currentTarget.contains(relatedTarget)) currentTarget.open = false;
  }

  // Keep a reading marker on the nearest visible ancestor without opening
  // branches the reader has deliberately collapsed.
  let current = byId.get(active);
  for (let parent = current?.parent; parent?.id; parent = parent.parent) {
    if (!expanded.has(parent.id)) current = parent;
  }
  const contents = <nav aria-label="Guide contents">
    <Branch nodes={roots} active={current?.id} {...{expanded, toggle, select}} />
  </nav>;
  return <>
    <div className="guide-contents-desktop"><p className="contents-heading">On this page</p>{contents}</div>
    <details ref={mobile} className="guide-contents-mobile" onBlur={closeOnExit}>
      <summary>On this page</summary>
      {contents}
    </details>
  </>;
}
