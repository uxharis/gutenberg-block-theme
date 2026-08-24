import { useBlockProps } from "@wordpress/block-editor";

export default function Edit() {
  const blockProps = useBlockProps({
    className: "custom-header-placeholder",
  });

  return <div {...blockProps}>Header Placeholder</div>;
}
