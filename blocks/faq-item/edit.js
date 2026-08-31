import { InnerBlocks, useBlockProps } from "@wordpress/block-editor";

const ALLOWED_BLOCKS = [
  "custom-block-theme/heading",
  "custom-block-theme/faq-answer",
];

const TEMPLATE = [
  [
    "custom-block-theme/heading",
    {
      size: "small",
      content: "Question..?",
    },
  ],
  ["custom-block-theme/faq-answer"],
];

export default function Edit() {
  const blockProps = useBlockProps({
    className: "ux-faq-item",
  });
  return (
    <>
      <div {...blockProps}>
        <InnerBlocks
          allowedBlocks={ALLOWED_BLOCKS}
          template={TEMPLATE}
          templateLock="all"
        />
      </div>
    </>
  );
}
