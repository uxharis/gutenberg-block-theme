import { RichText } from "@wordpress/block-editor";

export default function save({ attributes }) {
  const { content = "" } = attributes;

  return (
    <RichText.Content
      tagName="p"
      className="faq-answers" // <-- Same class yahan bhi add karein
      value={content}
    />
  );
}
