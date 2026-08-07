import { RichText } from "@wordpress/block-editor";

export default function save({ attributes }) {
  const { content, size, textColor, textAlign } = attributes;

  const tagName = {
    large: "h1",
    medium: "h2",
    small: "h3",
  }[size];

  return (
    <RichText.Content
      style={{ color: textColor, textAlign: textAlign }}
      tagName={tagName}
      className={`custom-heading custom-heading--${size}`}
      value={content}
    />
  );
}
