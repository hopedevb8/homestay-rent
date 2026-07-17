import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

type TunzWordmarkProps = {
  href?: string;
  className?: string;
  titleClassName?: string;
  subtitleClassName?: string;
};

function WordmarkContent({
  titleClassName,
  subtitleClassName,
}: Pick<TunzWordmarkProps, "titleClassName" | "subtitleClassName">) {
  return (
    <>
      <span
        className={cn(
          "block font-serif leading-[0.84] tracking-[0.08em]",
          titleClassName,
        )}
      >
        TUNZ
      </span>
      <span
        className={cn(
          "mt-0.5 block font-medium uppercase tracking-[0.34em]",
          subtitleClassName,
        )}
      >
        Homestay
      </span>
    </>
  );
}

export function TunzWordmark({
  href,
  className,
  titleClassName,
  subtitleClassName,
}: TunzWordmarkProps) {
  if (href) {
    return (
      <Link className={className} href={href}>
        <WordmarkContent
          subtitleClassName={subtitleClassName}
          titleClassName={titleClassName}
        />
      </Link>
    );
  }

  return (
    <div className={className}>
      <WordmarkContent
        subtitleClassName={subtitleClassName}
        titleClassName={titleClassName}
      />
    </div>
  );
}
