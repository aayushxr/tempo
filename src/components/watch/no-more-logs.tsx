import { KitchenSensors } from "./kitchen-sensors";
import { layout, Wordmark } from "./ui";
import { type Locale, translator } from "@/lib/i18n";

const CARD =
  "rounded-2xl bg-white shadow-[0_14px_34px_-16px_rgb(34_16_79/0.4)] ring-1 ring-line";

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

/**
 * What the sensor is and what it does. On hover it grows from where it sits (the caller sets the corner),
 * the sensor turns round on its upright axis and its light flashes green.
 */
function Sensor({
  className = "",
  locale,
}: {
  className?: string;
  locale: Locale;
}) {
  const t = translator(locale);
  return (
    <div
      className={`${CARD} items-center gap-3.5 p-4 transition-transform duration-300 ease-out group hover:scale-125 motion-reduce:transition-none ${className}`}
    >
      <span className="grid size-16 shrink-0 place-items-center rounded-xl bg-violet-100">
        <TurningSensor label={t("A small round white natour sensor.")} />
      </span>
      {/* On desktop the lines are set by hand and the card shrinks to them, so the space either side matches. */}
      <p className="text-sm leading-snug text-ink-muted lg:whitespace-nowrap">
        <span className="block font-bold text-ink">{t("Wireless sensor")}</span>
        <span className="lg:block">
          {t("Fits in any fridge, freezer or hot-hold")}
        </span>{" "}
        <span className="lg:block">
          {t("and checks the temperature every 5 minutes")}
        </span>
      </p>
    </div>
  );
}

/**
 * The answer to manual logs: one kitchen, a wireless sensor in every unit, each one sending its readings.
 * Each sensor is drawn as the natour sensor itself, with its unit's name beside it.
 */
export function NoMoreLogs({ locale = "en" }: { locale?: Locale }) {
  const t = translator(locale);
  return (
    <section
      id="automatic"
      aria-labelledby="automatic-title"
      className="scroll-mt-14 bg-paper"
    >
      <div className={`${layout.wrap} pt-8 lg:pt-10`}>
        <div className={`${layout.panel} ${layout.pad} bg-surface`}>
          <h2 id="automatic-title" className={layout.heading}>
            {t("Most kitchens still log temperatures by hand.")}{" "}
            {/* On its own line, flush with the far edge of the panel. */}
            <span className="mt-2 block text-end text-violet-600 sm:mt-4">
              <Wordmark /> {t("does it for you.")}
            </span>
          </h2>

          {/* The kitchen, still; only the sensors and their live labels move. */}
          <figure
            className="relative mt-6 max-sm:-mx-4 sm:mt-8"
          >
            <KitchenSensors locale={locale} markers />
            <Sensor
              locale={locale}
              className="absolute right-0 -bottom-4 z-10 hidden w-fit origin-bottom-right lg:flex"
            />
          </figure>

          {/* Below 1024px: the sensor card under the kitchen. */}
          <Sensor
            locale={locale}
            className="mt-2 flex sm:max-w-md lg:hidden"
          />
        </div>
      </div>
    </section>
  );
}
