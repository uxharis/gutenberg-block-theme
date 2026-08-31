import { RichText } from "@wordpress/block-editor";

export default function Edit({ attributes, setAttributes }) {
  const { content = "" } = attributes;

  return (
    <RichText
      tagName="p"
      className="my-custom-paragraph-class"
      value={content}
      onChange={(value) => setAttributes({ content: value })}
      placeholder="Answer..."
    />
  );
}
