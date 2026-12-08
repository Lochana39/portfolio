const ITEMS = ["Java", "Spring Boot", "Spring JPA", "MySQL", "REST APIs", "React", "JavaScript", "HTML5", "CSS3", "SCSS", "Bootstrap", "Adobe Experience Manager", "Edge Delivery Services", "Git", "Postman"];
export default function Marquee() {
  const row = ITEMS.map((t) => <span key={t}>{t}</span>);
  return (
    <div className="marquee" aria-hidden="true">
      <div className="mq-track">{row}{row}</div>
    </div>
  );
}
