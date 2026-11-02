export function PageHeading({ eyebrow, title, lead }: { eyebrow: string; title: string; lead: string }) {
  return <div className="page-heading"><div className="eyebrow"><span className="eyebrow-line" /> {eyebrow}</div><h1>{title}</h1><p className="page-lead">{lead}</p></div>;
}
