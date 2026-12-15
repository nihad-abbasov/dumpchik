import { inkForHex, orderCopy } from "@/lib/order-config";

type OrderPreviewProps = {
  color: string;
  colorName: string;
  title: string;
  caption?: string;
};

function lengthBand(value: string) {
  if (value.length > 28) return "long";
  if (value.length > 16) return "mid";
  return "short";
}

function spineUpper(value: string) {
  const locale = /[əğıöüşçƏĞİÖÜŞÇı]/.test(value) ? "az-AZ" : "en-US";
  return value.toLocaleUpperCase(locale);
}

export function OrderPreview({ color, colorName, title, caption }: OrderPreviewProps) {
  const shown = title.trim();
  const spine = spineUpper(shown);
  const ink = inkForHex(color);

  return (
    <figure className="order-preview">
      <div
        className="order-book"
        style={{
          ["--cover" as string]: color,
          ["--cover-ink" as string]: ink,
        }}
      >
        <div className="order-spine">
          <p className="order-spine-title" data-length={lengthBand(spine)}>
            {spine}
          </p>
          <p className="order-spine-mark">{orderCopy.wordmark}</p>
        </div>
        <div className="order-front">
          <div className="order-face">
            <span className="order-rule" />
            <p
              className={`order-face-title ${shown ? "" : "is-muted"}`}
              data-length={lengthBand(shown || orderCopy.previewEmpty)}
            >
              {shown || orderCopy.previewEmpty}
            </p>
          </div>
        </div>
      </div>
      <figcaption className="mt-3 text-center text-sm text-muted">
        {caption ?? `${orderCopy.selected}: ${colorName}`}
      </figcaption>
    </figure>
  );
}
