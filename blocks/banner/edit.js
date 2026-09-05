import {
  MediaUpload,
  MediaUploadCheck,
  InspectorControls,
  InnerBlocks,
  useBlockProps,
} from "@wordpress/block-editor";

import {
  Button,
  PanelBody,
  RangeControl,
  ColorPicker,
} from "@wordpress/components";

export default function Edit({ attributes, setAttributes }) {
  const {
    backgroundImageId,
    backgroundImageUrl,
    overlayColor,
    overlayOpacity,
    paddingTopDesktop,
    paddingBottomDesktop,
    paddingTopTablet,
    paddingBottomTablet,
    paddingTopMobile,
    paddingBottomMobile,
  } = attributes;

  const onSelectImage = (media) => {
    setAttributes({
      backgroundImageId: media.id,
      backgroundImageUrl: media.url,
    });
  };

  const removeImage = () => {
    setAttributes({
      backgroundImageId: undefined,
      backgroundImageUrl: undefined,
    });
  };

  const bannerStyle = backgroundImageUrl
    ? {
        backgroundImage: `url(${backgroundImageUrl})`,
      }
    : {};

  const blockProps = useBlockProps({
    className: "custom-banner",
    style: {
      ...bannerStyle,
      "--padding-top-desktop": paddingTopDesktop + "px",
      "--padding-bottom-desktop": paddingBottomDesktop + "px",
      "--padding-top-tablet": paddingTopTablet + "px",
      "--padding-bottom-tablet": paddingBottomTablet + "px",
      "--padding-top-mobile": paddingTopMobile + "px",
      "--padding-bottom-mobile": paddingBottomMobile + "px",
    },
  });

  return (
    <>
      <InspectorControls>
        <PanelBody title="Banner Settings" initialOpen={true}>
          <MediaUploadCheck>
            <MediaUpload
              onSelect={onSelectImage}
              allowedTypes={["image"]}
              value={backgroundImageId}
              render={({ open }) => (
                <>
                  <Button variant="primary" onClick={open}>
                    {backgroundImageUrl
                      ? "Change Background"
                      : "Select Background"}
                  </Button>

                  <hr />

                  <p>
                    <strong>Overlay Color</strong>
                  </p>

                  <ColorPicker
                    color={overlayColor}
                    onChange={(value) => setAttributes({ overlayColor: value })}
                    enableAlpha={false}
                  />

                  <RangeControl
                    label="Overlay Opacity"
                    value={overlayOpacity}
                    onChange={(value) =>
                      setAttributes({ overlayOpacity: value })
                    }
                    min={0}
                    max={100}
                  />
                </>
              )}
            />
          </MediaUploadCheck>

          {backgroundImageUrl && (
            <Button
              variant="secondary"
              onClick={removeImage}
              style={{ marginTop: "10px" }}
            >
              Remove Background
            </Button>
          )}
        </PanelBody>

        <PanelBody title="Desktop Spacing" initialOpen={false}>
          <RangeControl
            label="Top"
            value={paddingTopDesktop}
            min={0}
            max={300}
            onChange={(value) =>
              setAttributes({
                paddingTopDesktop: value,
              })
            }
          />

          <RangeControl
            label="Bottom"
            value={paddingBottomDesktop}
            min={0}
            max={300}
            onChange={(value) =>
              setAttributes({
                paddingBottomDesktop: value,
              })
            }
          />
        </PanelBody>

        <PanelBody title="Tablet Spacing" initialOpen={false}>
          <RangeControl
            label="Top"
            value={paddingTopTablet}
            min={0}
            max={300}
            onChange={(value) =>
              setAttributes({
                paddingTopTablet: value,
              })
            }
          />

          <RangeControl
            label="Bottom"
            value={paddingBottomTablet}
            min={0}
            max={300}
            onChange={(value) =>
              setAttributes({
                paddingBottomTablet: value,
              })
            }
          />
        </PanelBody>

        <PanelBody title="Mobile Spacing" initialOpen={false}>
          <RangeControl
            label="Top"
            value={paddingTopMobile}
            min={0}
            max={300}
            onChange={(value) =>
              setAttributes({
                paddingTopMobile: value,
              })
            }
          />

          <RangeControl
            label="Bottom"
            value={paddingBottomMobile}
            min={0}
            max={300}
            onChange={(value) =>
              setAttributes({
                paddingBottomMobile: value,
              })
            }
          />
        </PanelBody>
      </InspectorControls>

      <div {...blockProps}>
        <div
          className="custom-banner__overlay"
          style={{
            backgroundColor: overlayColor,
            opacity: overlayOpacity / 100,
          }}
        ></div>
        <div className="custom-banner__content">
          <InnerBlocks
            allowedBlocks={["custom-block-theme/heading"]}
            template={[
              [
                "custom-block-theme/heading",
                {
                  size: "large",
                  content: "Enter banner heading...",
                },
              ],
            ]}
            templateLock={false}
          />
        </div>
      </div>
    </>
  );
}
