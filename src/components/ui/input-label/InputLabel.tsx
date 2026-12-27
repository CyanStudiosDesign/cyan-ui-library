import {
  forwardRef,
  useId,
  type CSSProperties,
  type InputHTMLAttributes,
  type ReactNode,
} from "react";

import { cn } from "@/lib/cn";

export interface InputLabelProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "size"> {
  /** The label. It rests inside the field, then floats onto the top border. */
  label: ReactNode;
  /** Height of the field: 40, 48 or 56 px. */
  size?: "sm" | "md" | "lg";
  /** Marks the field invalid: danger border and label, and `aria-invalid`. */
  invalid?: boolean;
  /** Keeps the label floated even when the field is empty and unfocused. */
  alwaysFloat?: boolean;
  /** Classes for the wrapper element. */
  className?: string;
  /** Classes for the `<input>`. */
  inputClassName?: string;
}

const SIZE = {
  sm: { height: "h-10", pad: "0.875rem" },
  md: { height: "h-12", pad: "1rem" },
  lg: { height: "h-14", pad: "1.125rem" },
} as const;

/**
 * Outlined text field with a floating label. The label animates from the
 * placeholder position up onto the border when the field is focused or filled.
 *
 * State is pure CSS (`:focus`, `:placeholder-shown`, autofill) through Tailwind's
 * `peer` variants, so it works controlled, uncontrolled and with autofill.
 * Date, time and file inputs always show something, so give them `alwaysFloat`.
 *
 * The floated label paints `--input-label-bg` (default `var(--canvas)`) over the border to
 * cut the notch. On another surface: `className="[--input-label-bg:var(--surface)]"`.
 */
export const InputLabel = forwardRef<HTMLInputElement, InputLabelProps>(
  function InputLabel(
    {
      label,
      size = "md",
      invalid = false,
      alwaysFloat = false,
      id,
      placeholder,
      className,
      inputClassName,
      style,
      "aria-invalid": ariaInvalid,
      ...rest
    },
    ref
  ) {
    const autoId = useId();
    const inputId = id ?? autoId;
    const { height, pad } = SIZE[size];

    return (
      <div
        className={cn("relative block w-full", className)}
        style={{ "--il-pad": pad } as CSSProperties}
      >
        <input
          {...rest}
          ref={ref}
          id={inputId}
          style={style}
          // A non-empty placeholder is what makes :placeholder-shown track "is empty".
          // The real placeholder stays hidden until the label has floated away.
          placeholder={placeholder ?? " "}
          aria-invalid={invalid ? true : ariaInvalid}
          className={cn(
            "peer block w-full rounded-radius border border-border-strong bg-transparent px-[var(--il-pad)] text-base leading-tight text-fg outline-none",
            "transition-[border-color,box-shadow] duration-200 ease-[cubic-bezier(.2,.8,.2,1)] motion-reduce:transition-none",
            "placeholder:text-transparent placeholder:transition-colors focus:placeholder:text-fg-subtle",
            // hover, then focus (2px via a ring-style shadow, so nothing shifts)
            "hover:border-fg-muted focus:border-fg focus:shadow-[0_0_0_1px_var(--color-fg)]",
            // invalid
            "aria-invalid:border-danger aria-invalid:hover:border-danger aria-invalid:focus:border-danger aria-invalid:focus:shadow-[0_0_0_1px_var(--color-danger)]",
            // disabled
            "disabled:cursor-not-allowed disabled:border-border-disabled disabled:text-fg-subtle disabled:shadow-none",
            height,
            inputClassName
          )}
        />
        {/* After the input so the peer-* variants can react to its state. */}
        <label
          htmlFor={inputId}
          data-float={alwaysFloat || undefined}
          className={cn(
            // resting: inside the field, like a placeholder
            "pointer-events-none absolute top-1/2 left-[calc(var(--il-pad)-0.25rem)] z-10 max-w-[calc(100%-var(--il-pad))] origin-left -translate-y-1/2 truncate bg-transparent px-1 text-base leading-tight text-fg-subtle",
            "transition-[top,left,translate,scale,color,background-color] duration-200 ease-[cubic-bezier(.2,.8,.2,1)] motion-reduce:transition-none",
            // floated: focused, has a value, autofilled, or forced
            "peer-focus:top-0 peer-focus:left-[calc(var(--il-pad)-0.75rem)] peer-focus:scale-[.85] peer-focus:bg-[var(--input-label-bg,var(--color-canvas))] peer-focus:text-fg",
            "peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:left-[calc(var(--il-pad)-0.75rem)] peer-[:not(:placeholder-shown)]:scale-[.85] peer-[:not(:placeholder-shown)]:bg-[var(--input-label-bg,var(--color-canvas))] peer-[:not(:placeholder-shown)]:text-fg-muted",
            "peer-autofill:top-0 peer-autofill:left-[calc(var(--il-pad)-0.75rem)] peer-autofill:scale-[.85] peer-autofill:bg-[var(--input-label-bg,var(--color-canvas))] peer-autofill:text-fg-muted",
            "data-[float=true]:top-0 data-[float=true]:left-[calc(var(--il-pad)-0.75rem)] data-[float=true]:scale-[.85] data-[float=true]:bg-[var(--input-label-bg,var(--color-canvas))] data-[float=true]:text-fg-muted",
            // invalid / disabled
            "peer-aria-invalid:text-danger peer-aria-invalid:peer-focus:text-danger",
            "peer-disabled:text-fg-subtle"
          )}
        >
          {label}
        </label>
      </div>
    );
  }
);
