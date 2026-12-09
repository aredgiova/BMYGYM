export function FormPrivacySummary({ text }: { text: string }) {
  return <p className="form-privacy-summary">{text.split("hello@bmygym.com").map((part, index) => (
    <span key={index}>{index > 0 && <a href="mailto:hello@bmygym.com"><bdi dir="ltr">hello@bmygym.com</bdi></a>}{part}</span>
  ))}</p>;
}
