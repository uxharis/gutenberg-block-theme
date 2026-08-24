import {
  RichText,
  InspectorControls,
  BlockControls,
  AlignmentToolbar,
  useBlockProps,
} from "@wordpress/block-editor";

import {
  PanelBody,
  TextControl,
  ToggleControl,
  RangeControl,
  ColorPalette,
  SelectControl,
} from "@wordpress/components";

import { PanelColorSettings } from "@wordpress/block-editor";

import Icon from "./components/Icon";

export default function Edit({ attributes, setAttributes }) {
  const {
    text,
    url,
    openInNewTab,
    alignment,
    textColor,
    backgroundColor,
    hoverTextColor,
    hoverBackgroundColor,
    borderRadius,
    borderWidth,
    borderColor,
    paddingY,
    paddingX,
    fontSize,
    fontWeight,
    letterSpacing,
    textTransform,
    ariaLabel,
    nofollow,
    sponsored,
    width,
    showLeftIcon,
    showRightIcon,
    icon,
    iconSize,
  } = attributes;

  const rel = [
    openInNewTab ? "noopener noreferrer" : "",
    nofollow ? "nofollow" : "",
    sponsored ? "sponsored" : "",
  ]
    .filter(Boolean)
    .join(" ");

  const blockProps = useBlockProps({
    style: {
      textAlign: alignment,
    },
  });

  return (
    <>
      <BlockControls>
        <AlignmentToolbar
          value={alignment}
          onChange={(value) =>
            setAttributes({
              alignment: value || "left",
            })
          }
        />
      </BlockControls>
      <InspectorControls>
        <PanelBody title="Button Settings" initialOpen={true}>
          <TextControl
            label="Button URL"
            value={url}
            onChange={(value) =>
              setAttributes({
                url: value,
              })
            }
            placeholder="https://example.com"
          />
          <ToggleControl
            label="Open in new tab"
            checked={openInNewTab}
            onChange={(value) =>
              setAttributes({
                openInNewTab: value,
              })
            }
          />
          <PanelColorSettings
            title="Colors"
            colorSettings={[
              {
                label: "Text Color",
                value: textColor,
                onChange: (value) =>
                  setAttributes({
                    textColor: value,
                  }),
              },
              {
                label: "Background Color",
                value: backgroundColor,
                onChange: (value) =>
                  setAttributes({
                    backgroundColor: value,
                  }),
              },
            ]}
          />
          <p>Hover Background</p>

          <ColorPalette
            value={hoverBackgroundColor}
            onChange={(value) =>
              setAttributes({
                hoverBackgroundColor: value,
              })
            }
          />

          <p>Hover Text</p>

          <ColorPalette
            value={hoverTextColor}
            onChange={(value) =>
              setAttributes({
                hoverTextColor: value,
              })
            }
          />
          <TextControl
            label="ARIA Label"
            value={ariaLabel}
            onChange={(value) =>
              setAttributes({
                ariaLabel: value,
              })
            }
          />

          <ToggleControl
            label="Add nofollow"
            checked={nofollow}
            onChange={(value) =>
              setAttributes({
                nofollow: value,
              })
            }
          />

          <ToggleControl
            label="Add sponsored"
            checked={sponsored}
            onChange={(value) =>
              setAttributes({
                sponsored: value,
              })
            }
          />

          <SelectControl
            label="Button Width"
            value={width}
            options={[
              { label: "Auto", value: "auto" },
              { label: "Full Width", value: "100%" },
            ]}
            onChange={(value) =>
              setAttributes({
                width: value,
              })
            }
          />
          <ToggleControl
            label="Show Left Icon"
            checked={showLeftIcon}
            onChange={(value) =>
              setAttributes({
                showLeftIcon: value,
              })
            }
          />

          <ToggleControl
            label="Show Right Icon"
            checked={showRightIcon}
            onChange={(value) =>
              setAttributes({
                showRightIcon: value,
              })
            }
          />

          <SelectControl
            label="Icon"
            value={icon}
            options={[
              { label: "Arrow Right", value: "arrow-right" },
              { label: "Arrow Up Right", value: "arrow-up-right" },
              { label: "Plus", value: "plus" },
              { label: "Download", value: "download" },
              { label: "External Link", value: "external-link" },
            ]}
            onChange={(value) =>
              setAttributes({
                icon: value,
              })
            }
          />
          <RangeControl
            label="Icon Size"
            value={iconSize}
            onChange={(value) =>
              setAttributes({
                iconSize: value,
              })
            }
            min={12}
            max={40}
          />
        </PanelBody>
        <PanelBody title="Border" initialOpen={false}>
          <RangeControl
            label="Border Radius"
            value={borderRadius}
            onChange={(value) => setAttributes({ borderRadius: value })}
            min={0}
            max={100}
          />

          <RangeControl
            label="Border Width"
            value={borderWidth}
            onChange={(value) => setAttributes({ borderWidth: value })}
            min={0}
            max={10}
          />

          <p>Border Color</p>

          <ColorPalette
            value={borderColor}
            onChange={(value) =>
              setAttributes({
                borderColor: value,
              })
            }
          />
        </PanelBody>
        <PanelBody title="Spacing" initialOpen={false}>
          <RangeControl
            label="Padding Top & Bottom"
            value={paddingY}
            onChange={(value) => setAttributes({ paddingY: value })}
            min={0}
            max={60}
          />

          <RangeControl
            label="Padding Left & Right"
            value={paddingX}
            onChange={(value) => setAttributes({ paddingX: value })}
            min={0}
            max={100}
          />
        </PanelBody>
        <PanelBody title="Typography" initialOpen={false}>
          <RangeControl
            label="Font Size"
            value={fontSize}
            onChange={(value) =>
              setAttributes({
                fontSize: value,
              })
            }
            min={10}
            max={60}
          />

          <SelectControl
            label="Font Weight"
            value={fontWeight}
            options={[
              { label: "Light (300)", value: "300" },
              { label: "Normal (400)", value: "400" },
              { label: "Medium (500)", value: "500" },
              { label: "Semi Bold (600)", value: "600" },
              { label: "Bold (700)", value: "700" },
            ]}
            onChange={(value) =>
              setAttributes({
                fontWeight: value,
              })
            }
          />

          <RangeControl
            label="Letter Spacing"
            value={letterSpacing}
            onChange={(value) =>
              setAttributes({
                letterSpacing: value,
              })
            }
            min={0}
            max={10}
          />

          <SelectControl
            label="Text Transform"
            value={textTransform}
            options={[
              { label: "None", value: "none" },
              { label: "Uppercase", value: "uppercase" },
              { label: "Lowercase", value: "lowercase" },
              { label: "Capitalize", value: "capitalize" },
            ]}
            onChange={(value) =>
              setAttributes({
                textTransform: value,
              })
            }
          />
        </PanelBody>
      </InspectorControls>
      <div {...blockProps}>
        <a
          href={url}
          onClick={(event) => event.preventDefault()}
          className="cta"
          target={openInNewTab ? "_blank" : undefined}
          rel={rel || undefined}
          aria-label={ariaLabel || undefined}
          style={{
            color: textColor,
            backgroundColor: backgroundColor,
            borderRadius: borderRadius + "px",
            borderWidth: borderWidth + "px",
            borderStyle: "solid",
            borderColor: borderColor,
            padding: `${paddingY}px ${paddingX}px`,
            fontSize: `${fontSize}px`,
            fontWeight: fontWeight,
            letterSpacing: `${letterSpacing}px`,
            textTransform: textTransform,
            width,
            textAlign: "center",
            "--btn-hover-bg": hoverBackgroundColor,
            "--btn-hover-color": hoverTextColor,
          }}
        >
          {showLeftIcon && <Icon type={icon} size={iconSize} />}
          <RichText
            tagName="span"
            value={text}
            onChange={(value) => setAttributes({ text: value })}
            placeholder="Button Text..."
          />
          {showRightIcon && <Icon type={icon} size={iconSize} />}
        </a>
      </div>
    </>
  );
}
