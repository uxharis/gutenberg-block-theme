import { InnerBlocks, useBlockProps } from "@wordpress/block-editor";

const ALLOWED_BLOCKS = ["core/heading", "core/paragraph"];

const TEMPLATE = [
  [
    "core/heading",
    {
      placeholder: "Testimonial Title...",
    },
  ],
  [
    "core/paragraph",
    {
      placeholder: "Testimonial content...",
    },
  ],
];

export default function Edit() {
  const blockProps = useBlockProps({
    className: "testimonial-slide",
  });

  return (
    <div {...blockProps}>
      <InnerBlocks
        allowedBlocks={ALLOWED_BLOCKS}
        template={TEMPLATE}
        templateLock="all"
      />
    </div>
  );
}
