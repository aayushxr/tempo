/**
 * The sensor itself, rendered in 3D from the kit model: 90 frames of one full turn side by side in one image.
 * At rest it shows the first frame (face on); while the card is hovered it steps through the turn, and a second
 * strip holding only its lit status light flashes on top, so the light turns with the face.
 */
const TURN = "bg-size-[9000%_100%] bg-no-repeat";

export function TurningSensor({ label }: { label: string }) {
  return (
    <span className="relative size-14 drop-shadow-[0_4px_6px_rgb(34_16_79/0.25)]">
      <span
        role="img"
        aria-label={label}
        className={`absolute inset-0 bg-[url(/photos/sensor-plain.webp)] ${TURN} group-hover:animate-turn motion-reduce:animate-none!`}
      />
      <span
        aria-hidden
        className={`absolute inset-0 bg-[url(/photos/sensor-plain-led.webp)] opacity-0 ${TURN} group-hover:animate-turn-blink motion-reduce:animate-none!`}
      />
    </span>
  );
}
