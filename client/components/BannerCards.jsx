const CARDS = [
  ['/queue-assistance/', '◉', 'Queue Assistance', 'Help with hospital counters and waiting lines.'],
  ['/reports-collection/', '▤', 'Reports & Documents', 'Authorised collection and paperwork support.'],
  ['/dashboard/?next=book', '▦', 'Book Assistance', 'Tell us what help you need.'],
];

export default function BannerCards() {
  return (
    <div className="editorial-hero-inner">
      <div className="editorial-hero-cards" aria-label="Popular Care Associate services">
        {CARDS.map(([href, symbol, title, text]) => (
          <a className="editorial-hero-card" href={href} key={href}>
            <span className="editorial-card-symbol" aria-hidden="true">{symbol}</span>
            <strong>{title}</strong>
            <small>{text}</small>
            <span className="editorial-card-arrow" aria-hidden="true">↗</span>
          </a>
        ))}
      </div>
    </div>
  );
}
