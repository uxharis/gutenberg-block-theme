import { InnerBlocks, useBlockProps } from "@wordpress/block-editor";

export default function Save() {
  const blockProps = useBlockProps.save({
    className: "ux-faq-item",
  });

  return (
    <div {...blockProps}>
      <InnerBlocks.Content />
    </div>
  );
}
