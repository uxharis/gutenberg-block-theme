import { InnerBlocks, useBlockProps } from "@wordpress/block-editor";

export default function Save({ attributes }) {
  const {
    allowMultiple,
    iconStyle,
    backgroundColor,
    textColor,
    borderColor,
    padding,
    borderWidth,
    borderRadius,
  } = attributes;

  const blockProps = useBlockProps.save({
    className: "ux-faq",
    "data-allow-multiple": allowMultiple,
    "data-icon-style": iconStyle,
    style: {
      "--ux-faq-bg": backgroundColor || "transparent",
      "--ux-faq-text": textColor || "inherit",
      "--ux-faq-border-color": borderColor || "transparent",
      "--ux-faq-padding": `${padding ?? 10}px`,
      "--ux-faq-border-width": `${borderWidth ?? 1}px`,
      "--ux-faq-border-radius": `${borderRadius ?? 1}px`,
    },
  });

  return (
    <div {...blockProps}>
      <InnerBlocks.Content />
    </div>
  );
}
