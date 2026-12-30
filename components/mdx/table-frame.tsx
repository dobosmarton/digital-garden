import * as React from "react";

// Wide tables scroll inside their own box instead of widening the page on phones.
export function TableFrame({ children, ...props }: React.ComponentProps<"table">) {
  return (
    <div className="table-scroll">
      <table {...props}>{children}</table>
    </div>
  );
}
