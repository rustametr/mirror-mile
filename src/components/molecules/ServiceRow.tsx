export function ServiceRow({number,title,description}:{number:string;title:string;description:string}) {
 return <article className="service-row"><strong className="blue display">{number}</strong><div><h3>{title}</h3><p>{description}</p></div></article>;
}