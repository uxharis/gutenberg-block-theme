import { useBlockProps } from "@wordpress/block-editor";

export default function Edit() {
  const blockProps = useBlockProps({
    className: "custom-footer-placeholder",
  });

  return <div {...blockProps}>Footer Placeholder</div>;
}
