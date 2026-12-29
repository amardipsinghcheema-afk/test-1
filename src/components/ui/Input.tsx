import {
  forwardRef,
  type InputHTMLAttributes,
  type SelectHTMLAttributes,
  type TextareaHTMLAttributes,
} from "react";
import { cn } from "@/lib/cn";

const baseFieldStyles = [
  "w-full rounded-sm border border-gold/25 bg-obsidian/90 px-4 py-3 text-sm text-ivory",
  "placeholder:text-ivory-subtle transition-colors duration-200",
  "hover:border-gold/45 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold/60",
  "disabled:cursor-not-allowed disabled:opacity-50",
].join(" ");

interface FieldMetaProps {
  label?: string;
  helperText?: string;
  error?: string;
}

export interface InputProps extends InputHTMLAttributes<HTMLInputElement>, FieldMetaProps {}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ id, label, helperText, error, className, ...props }, ref) => {
    return (
      <div className="space-y-1.5">
        {label && (
          <label htmlFor={id} className="block text-xs font-medium tracking-[0.08em] text-ivory uppercase">
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={id}
          aria-invalid={Boolean(error)}
          className={cn(baseFieldStyles, error && "border-red-400/70 focus:border-red-400", className)}
          {...props}
        />
        {error ? (
          <p role="alert" className="text-xs text-red-300">
            {error}
          </p>
        ) : helperText ? (
          <p className="text-xs text-ivory-subtle">{helperText}</p>
        ) : null}
      </div>
    );
  }
);
Input.displayName = "Input";

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement>, FieldMetaProps {}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ id, label, helperText, error, className, ...props }, ref) => {
    return (
      <div className="space-y-1.5">
        {label && (
          <label htmlFor={id} className="block text-xs font-medium tracking-[0.08em] text-ivory uppercase">
            {label}
          </label>
        )}
        <textarea
          ref={ref}
          id={id}
          aria-invalid={Boolean(error)}
          className={cn(
            baseFieldStyles,
            "min-h-[112px] resize-y",
            error && "border-red-400/70 focus:border-red-400",
            className
          )}
          {...props}
        />
        {error ? (
          <p role="alert" className="text-xs text-red-300">
            {error}
          </p>
        ) : helperText ? (
          <p className="text-xs text-ivory-subtle">{helperText}</p>
        ) : null}
      </div>
    );
  }
);
Textarea.displayName = "Textarea";

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement>, FieldMetaProps {}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ id, label, helperText, error, className, children, ...props }, ref) => {
    return (
      <div className="space-y-1.5">
        {label && (
          <label htmlFor={id} className="block text-xs font-medium tracking-[0.08em] text-ivory uppercase">
            {label}
          </label>
        )}
        <select
          ref={ref}
          id={id}
          aria-invalid={Boolean(error)}
          className={cn(baseFieldStyles, error && "border-red-400/70 focus:border-red-400", className)}
          {...props}
        >
          {children}
        </select>
        {error ? (
          <p role="alert" className="text-xs text-red-300">
            {error}
          </p>
        ) : helperText ? (
          <p className="text-xs text-ivory-subtle">{helperText}</p>
        ) : null}
      </div>
    );
  }
);
Select.displayName = "Select";
