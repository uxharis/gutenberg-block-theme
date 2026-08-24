import { InnerBlocks, useBlockProps } from "@wordpress/block-editor";

export default function Save() {
  const blockProps = useBlockProps.save({
    className: "testimonial-slide swiper-slide",
  });

  return (
    <div {...blockProps}>
      <InnerBlocks.Content />
    </div>
  );
}
