export type Selections = Record<string, string | undefined>;

/**
 * Replace template variables like `{{name}}` with values from `selections`.
 * Missing variables are replaced with an empty string.
 */
export function render(template: string, selections: Selections): string {
  return template.replace(/{{(\w+)}}/g, (_, key) => {
    const value = selections[key];
    return value !== undefined ? String(value) : "";
  });
}
