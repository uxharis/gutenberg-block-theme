import { InnerBlocks, InspectorControls } from "@wordpress/block-editor";

import {
  PanelBody,
  ToggleControl,
  RangeControl,
  SelectControl,
} from "@wordpress/components";

export default function Edit({ attributes, setAttributes }) {
  const {
    autoplay,
    autoplayDelay,
    loop,
    slidesDesktop,
    slidesTablet,
    slidesMobile,
    showNavigation,
    showPagination,
    contentAlignment,
    equalHeight,
    slideSpacing,
    transitionEffect,
  } = attributes;

  return (
    <>
      <InspectorControls>
        <PanelBody title="Slider Settings" initialOpen={true}>
          <ToggleControl
            label="Autoplay"
            checked={autoplay}
            onChange={(value) =>
              setAttributes({
                autoplay: value,
              })
            }
          />

          <RangeControl
            label="Slide Spacing"
            value={slideSpacing}
            onChange={(value) =>
              setAttributes({
                slideSpacing: value,
              })
            }
            min={0}
            max={100}
            step={5}
          />

          <SelectControl
            label="Transition Effect"
            value={transitionEffect}
            options={[
              { label: "Slide", value: "slide" },
              { label: "Fade", value: "fade" },
            ]}
            onChange={(value) =>
              setAttributes({
                transitionEffect: value,
              })
            }
          />

          {autoplay && (
            <RangeControl
              label="Autoplay Delay (ms)"
              value={autoplayDelay}
              onChange={(value) =>
                setAttributes({
                  autoplayDelay: value,
                })
              }
              min={2000}
              max={10000}
              step={500}
            />
          )}

          <ToggleControl
            label="Loop"
            checked={loop}
            onChange={(value) =>
              setAttributes({
                loop: value,
              })
            }
          />
        </PanelBody>

        <PanelBody title="Responsive Slides" initialOpen={false}>
          <RangeControl
            label="Desktop Slides"
            value={slidesDesktop}
            onChange={(value) =>
              setAttributes({
                slidesDesktop: value,
              })
            }
            min={1}
            max={4}
          />

          <RangeControl
            label="Tablet Slides"
            value={slidesTablet}
            onChange={(value) =>
              setAttributes({
                slidesTablet: value,
              })
            }
            min={1}
            max={3}
          />

          <RangeControl
            label="Mobile Slides"
            value={slidesMobile}
            onChange={(value) =>
              setAttributes({
                slidesMobile: value,
              })
            }
            min={1}
            max={2}
          />
        </PanelBody>
        <PanelBody title="Navigation" initialOpen={false}>
          <ToggleControl
            label="Show Arrows"
            checked={showNavigation}
            onChange={(value) =>
              setAttributes({
                showNavigation: value,
              })
            }
          />

          <ToggleControl
            label="Show Pagination"
            checked={showPagination}
            onChange={(value) =>
              setAttributes({
                showPagination: value,
              })
            }
          />
        </PanelBody>
        <PanelBody title="Alignment & Height" initialOpen={false}>
          <SelectControl
            label="Content Alignment"
            value={contentAlignment}
            options={[
              { label: "Left", value: "left" },
              { label: "Center", value: "center" },
              { label: "Right", value: "right" },
            ]}
            onChange={(value) =>
              setAttributes({
                contentAlignment: value,
              })
            }
          />

          <ToggleControl
            label="Equal Height Slides"
            checked={equalHeight}
            onChange={(value) =>
              setAttributes({
                equalHeight: value,
              })
            }
          />
        </PanelBody>
      </InspectorControls>
      <div>
        <InnerBlocks
          allowedBlocks={["custom-block-theme/testimonial-slide"]}
          template={[["custom-block-theme/testimonial-slide"]]}
          templateLock={false}
          renderAppender={InnerBlocks.ButtonBlockAppender}
        />
      </div>
    </>
  );
}
