import {
  RichText,
  InspectorControls,
  AlignmentToolbar,
  BlockControls,
  ColorPalette,
} from "@wordpress/block-editor";

import { PanelBody, SelectControl } from "@wordpress/components";

export default function Edit({ attributes, setAttributes }) {
  const { content, size, textColor, textAlign } = attributes;

  const tagName = {
    large: "h1",
    medium: "h2",
    small: "h3",
  }[size];

  return (
    <>
      <BlockControls>
        <AlignmentToolbar
          value={textAlign}
          onChange={(value) =>
            setAttributes({
              textAlign: value || "left",
            })
          }
        />
      </BlockControls>
      <InspectorControls>
        <PanelBody title="Heading Settings" initialOpen={true}>
          <SelectControl
            label="Heading Size"
            value={size}
            options={[
              {
                label: "Large",
                value: "large",
              },
              {
                label: "Medium",
                value: "medium",
              },
              {
                label: "Small",
                value: "small",
              },
            ]}
            onChange={(value) => setAttributes({ size: value })}
          />

          <p>Text Color</p>

          <ColorPalette
            value={textColor}
            onChange={(value) =>
              setAttributes({
                textColor: value,
              })
            }
          />
        </PanelBody>
      </InspectorControls>

      <RichText
        style={{ color: textColor, textAlign: textAlign }}
        tagName={tagName}
        className={`custom-heading custom-heading--${size}`}
        value={content}
        onChange={(value) => setAttributes({ content: value })}
        placeholder="Enter heading..."
      />
    </>
  );
}
