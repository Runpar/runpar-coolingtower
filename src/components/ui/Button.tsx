import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "solid" | "line" | "text";

type CommonProps = {
  variant?: Variant;
  children: ReactNode;
  className?: string;
};

type AnchorProps = CommonProps & {
  href: string;
  external?: boolean;
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "className" | "children">;

type NativeButtonProps = CommonProps & {
  href?: undefined;
  external?: undefined;
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children">;

export type ButtonProps = AnchorProps | NativeButtonProps;

const BASE =
  "inline-flex items-center justify-center gap-2 min-h-11 px-5 text-base font-medium transition-colors cursor-pointer";

const VARIANTS: Record<Variant, string> = {
  solid: "bg-lux-gold text-black hover:bg-lux-soft",
  line: "border border-lux-gold text-lux-gold hover:bg-lux-gold hover:text-black",
  text: "text-lux-gold hover:text-lux-text",
};

const isExternalHref = (href: string) => /^(https?:|tel:|mailto:)/i.test(href);

export default function Button(props: ButtonProps) {
  const { variant = "solid", className = "", children } = props;
  const classes = `${BASE} ${VARIANTS[variant]} ${className}`.trim();

  if (props.href !== undefined) {
    const { href, external, variant: _v, className: _c, children: _ch, ...rest } = props;
    if (external || isExternalHref(href)) {
      const newTab = external || /^https?:/i.test(href);
      return (
        <a
          href={href}
          className={classes}
          {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          {...rest}
        >
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} {...rest}>
        {children}
      </Link>
    );
  }

  const { variant: _v, className: _c, children: _ch, external: _e, href: _h, ...rest } = props;
  return (
    <button type="button" className={classes} {...rest}>
      {children}
    </button>
  );
}
