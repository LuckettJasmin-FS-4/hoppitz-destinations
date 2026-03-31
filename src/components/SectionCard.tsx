type SectionCardProps = {
  title: string;
  text: string;
  image?: string;
  alt?: string;
};

export default function SectionCard({ title, text, image, alt }: SectionCardProps) {
  return (
    <article className="card">
      {image ? <img src={image} alt={alt ?? title} className="card-image" /> : null}
      <div className="card-body">
        <h3>{title}</h3>
        <p>{text}</p>
      </div>
    </article>
  );
}
