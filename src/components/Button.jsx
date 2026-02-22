import React from "react";

export default function Button({
  type,
  onClick,
  className,
  children,
  ...rest
}) {
  return (
    <button type={type} onClick={onClick} className={className} {...rest}>
      {children}
    </button>
  );
}
