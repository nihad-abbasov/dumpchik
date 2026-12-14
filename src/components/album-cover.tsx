type AlbumCoverProps = {
  color: string;
  ink: string;
  label: string;
  muted?: boolean;
  size?: "sm" | "md" | "lg";
  tilt?: { x: number; y: number };
  showSpine?: boolean;
  spine?: string;
  image?: string | null;
};

export function AlbumCover({
  color,
  ink,
  label,
  muted = false,
  size = "md",
  tilt,
  showSpine = false,
  spine = "",
  image,
}: AlbumCoverProps) {
  const titleClass =
    size === "sm"
      ? label.length > 18
        ? "text-lg"
        : "text-2xl"
      : label.length > 28
        ? "text-[1.35rem]"
        : label.length > 16
          ? "text-[1.75rem]"
          : size === "lg"
            ? "text-[2.35rem]"
            : "text-[2rem]";

  return (
    <div className="album-scene">
      <div
        className={tilt ? "album album-tilt" : "album"}
        data-size={size}
        style={{
          ["--cover" as string]: color,
          ["--cover-ink" as string]: ink,
          transform: tilt
            ? `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`
            : undefined,
        }}
      >
        <div className="album-back" />
        <div className="album-pages" />
        {showSpine ? (
          <div className="album-spine">
            {spine.trim() ? <p className="album-spine-text">{spine.trim()}</p> : null}
          </div>
        ) : null}
        <div className="album-board">
          <div className={`album-face ${image ? "has-photo" : ""}`}>
            <span className="album-rule" />
            <p className={`album-title ${titleClass} ${muted ? "is-muted" : ""}`}>
              {label}
            </p>
            {image ? (
              // The photograph is a data URL chosen in the browser, so it is not a remote image.
              // eslint-disable-next-line @next/next/no-img-element
              <img className="album-photo" src={image} alt="" />
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
