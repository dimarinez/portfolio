import type { ComponentPropsWithoutRef } from "react";

/** Real document navigation enables native view transitions and history restoration. */
export default function PageLink(props: ComponentPropsWithoutRef<"a">) {
  return <a {...props} />;
}
