import type {
  ComponentRenderer,
  DefinedComponent,
} from "@openuidev/react-lang";

/**
 * Bolt a renderer onto a schema-only component definition.
 *
 * The `*-schema.ts` modules define every component with a null renderer so
 * they stay importable from a route handler. This is where the browser puts
 * the React back. `props`, `ref`, `name` and `description` come through
 * untouched, so the tree the parser validates against is the same one the
 * prompt was generated from.
 *
 * The cast is the seam between two packages that describe the same object with
 * a different generic parameter for the renderer. It is confined to this
 * function on purpose.
 */
export function withView<P>(
  def: unknown,
  component: ComponentRenderer<P>,
): DefinedComponent {
  return {
    ...(def as Record<string, unknown>),
    component,
  } as unknown as DefinedComponent;
}
