import React from "react";

// Only accent the directive or executable. Arguments, comments, newlines and
// indentation retain their original characters for selection and clipboard use.
export default function GuideCode({children}) {
  const lines = String(children).split("\n");
  return <code>{lines.map((line, index) => {
    const command = /^(\s*)(#SBATCH\b|#!\S+|[a-zA-Z][\w./-]*)(?=\s|$)/.exec(line);
    return <React.Fragment key={index}>
      {index > 0 && "\n"}{command ? <>{command[1]}<span className="code-key">{command[2]}</span>{line.slice(command[0].length)}</> : line}
    </React.Fragment>;
  })}</code>;
}
