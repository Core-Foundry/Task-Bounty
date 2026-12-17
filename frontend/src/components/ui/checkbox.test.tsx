/**
 * Accessibility tests for the Checkbox component — refs #38.
 */
import React from "react";
import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

import { Checkbox } from "./checkbox";

describe("Checkbox — form accessibility (issue #38)", () => {
  it("associates its label with the checkbox id", () => {
    const html = renderToStaticMarkup(<Checkbox id="terms" label="Accept terms" />);

    expect(html).toContain('id="terms"');
    expect(html).toContain('for="terms"');
    expect(html).toContain("Accept terms");
  });

  it("generates an id and matching label when none is provided", () => {
    const html = renderToStaticMarkup(<Checkbox label="First" />);

    const labelFor = html.match(/\bfor="([^"]+)"/)?.[1];
    const inputId = html.match(/\bid="([^"]+)"/)?.[1];

    expect(labelFor).toBeTruthy();
    expect(labelFor).toBe(inputId);
  });

  it("links an error message to the checkbox via aria-describedby and role=alert", () => {
    const html = renderToStaticMarkup(
      <Checkbox id="terms" label="Accept terms" error="This field is required" />,
    );

    expect(html).toContain('aria-describedby="terms-error"');
    expect(html).toContain('aria-invalid="true"');
    expect(html).toContain('id="terms-error"');
    expect(html).toContain('role="alert"');
    expect(html).toContain("This field is required");
  });

  it("preserves a caller-supplied aria-describedby when an error is present", () => {
    const html = renderToStaticMarkup(
      <Checkbox
        id="terms"
        label="Accept terms"
        error="Required"
        aria-describedby="terms-hint"
      />,
    );

    expect(html).toContain('aria-describedby="terms-hint terms-error"');
  });

  it("does not mark the checkbox invalid when there is no error", () => {
    const html = renderToStaticMarkup(<Checkbox id="terms" label="Accept terms" />);

    expect(html).not.toContain("aria-invalid");
    expect(html).not.toContain("aria-describedby");
  });
});
