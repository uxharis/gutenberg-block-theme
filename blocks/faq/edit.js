import {
  InnerBlocks,
  InspectorControls,
  useBlockProps,
} from "@wordpress/block-editor";

import {
  PanelBody,
  ToggleControl,
  SelectControl,
  RangeControl,
  ColorPalette,
} from "@wordpress/components";

import { useSelect } from "@wordpress/data";

export default function Edit({ attributes, setAttributes }) {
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

  const themeColors = useSelect(
    (select) => select("core/block-editor").getSettings().colors?.theme || [],
    [],
  );

  const blockProps = useBlockProps({
    className: "ux-faq",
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
    <>
      <InspectorControls>
        <PanelBody title="FAQ Settings" initialOpen={true}>
          <ToggleControl
            label="Allow Multiple Open"
            checked={allowMultiple}
            onChange={(value) =>
              setAttributes({
                allowMultiple: value,
              })
            }
          />

          <SelectControl
            label="FAQ Icon"
            value={iconStyle}
            options={[
              {
                label: "Plus / Minus",
                value: "plus",
              },
              {
                label: "Chevron Up / Down",
                value: "chevron",
              },
            ]}
            onChange={(value) =>
              setAttributes({
                iconStyle: value,
              })
            }
          />

          <p>Background Color</p>

          <ColorPalette
            colors={themeColors}
            value={backgroundColor}
            onChange={(value) =>
              setAttributes({
                backgroundColor: value || "",
              })
            }
            clearable
          />

          <p>Text Color</p>

          <ColorPalette
            colors={themeColors}
            value={textColor}
            onChange={(value) =>
              setAttributes({
                textColor: value || "",
              })
            }
            clearable
          />

          <p>Border Color</p>

          <ColorPalette
            colors={themeColors}
            value={borderColor}
            onChange={(value) =>
              setAttributes({
                borderColor: value || "",
              })
            }
            clearable
          />

          <RangeControl
            label="Padding"
            value={padding}
            onChange={(value) =>
              setAttributes({
                padding: value,
              })
            }
            min={0}
            max={100}
          />

          <RangeControl
            label="Border Width"
            value={borderWidth}
            onChange={(value) =>
              setAttributes({
                borderWidth: value,
              })
            }
            min={0}
            max={10}
          />

          <RangeControl
            label="Border Radius"
            value={borderRadius}
            onChange={(value) =>
              setAttributes({
                borderRadius: value,
              })
            }
            min={0}
            max={50}
          />
        </PanelBody>
      </InspectorControls>

      <div {...blockProps}>
        <InnerBlocks
          allowedBlocks={["custom-block-theme/faq-item"]}
          template={[["custom-block-theme/faq-item"]]}
          templateLock={false}
          renderAppender={InnerBlocks.ButtonBlockAppender}
        />
      </div>
    </>
  );
}
