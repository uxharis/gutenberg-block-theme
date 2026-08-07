import { InnerBlocks } from "@wordpress/block-editor";

export default function save({ attributes }) {
  const {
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

  return (
    <div
      className="custom-banner"
      style={{
        backgroundImage: backgroundImageUrl
          ? `url(${backgroundImageUrl})`
          : undefined,

        "--padding-top-desktop": paddingTopDesktop + "px",

        "--padding-bottom-desktop": paddingBottomDesktop + "px",

        "--padding-top-tablet": paddingTopTablet + "px",

        "--padding-bottom-tablet": paddingBottomTablet + "px",

        "--padding-top-mobile": paddingTopMobile + "px",

        "--padding-bottom-mobile": paddingBottomMobile + "px",
      }}
    >
      <div
        className="custom-banner__overlay"
        style={{
          backgroundColor: overlayColor,
          opacity: overlayOpacity / 100,
        }}
      />

      <div className="custom-banner__content">
        <InnerBlocks.Content />
      </div>
    </div>
  );
}
