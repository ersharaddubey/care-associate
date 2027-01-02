export default function TextPressure({ text, as: Tag = 'div', className = '' }) {
  return (
    <Tag data-pressure="" className={className} aria-label={text}>
      {text.split(' ').map((word, w) => (
        <b key={w} aria-hidden="true">
          {[...word].map((char, c) => (
            <i key={c} data-char>{char}</i>
          ))}
        </b>
      ))}
    </Tag>
  );
}
