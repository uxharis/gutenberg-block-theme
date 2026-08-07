import { RichText } from "@wordpress/block-editor";
import Icon from "./components/Icon";
export default function save({ attributes }) {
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
  } = attributes;

  const rel = [
    openInNewTab ? "noopener noreferrer" : "",
    nofollow ? "nofollow" : "",
    sponsored ? "sponsored" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <>
      <div style={{ textAlign: alignment }}>
        <a
          href={url}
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
          {showLeftIcon && <Icon type={icon} />}
          <RichText.Content tagName="span" value={text} />
          {showRightIcon && <Icon type={icon} />}
        </a>
      </div>
    </>
  );
}
