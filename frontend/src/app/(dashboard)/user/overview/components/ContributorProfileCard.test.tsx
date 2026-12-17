/**
 * Accessibility tests for ContributorProfileCard — refs #38.
 *
 * Uses renderToStaticMarkup so no extra test dependencies are required.
 */
import React from "react";
import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

import ContributorProfileCard from "./ContributorProfileCard";

describe("ContributorProfileCard — form accessibility (issue #38)", () => {
  it("associates every label with a uniquely identified form control", () => {
    const html = renderToStaticMarkup(<ContributorProfileCard />);

    const forValues = [...html.matchAll(/\bfor="([^"]+)"/g)].map((m) => m[1]);
    const idValues = [...html.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]);

    expect(forValues).toHaveLength(6);
    expect(new Set(idValues).size).toBe(idValues.length);
    for (const forValue of forValues) {
      expect(idValues, `No element with id="${forValue}" found`).toContain(
        forValue,
      );
    }
  });

  it("renders labelled inputs and textareas for profile fields", () => {
    const html = renderToStaticMarkup(<ContributorProfileCard />);

    expect(html).toContain('for="profile-name"');
    expect(html).toContain('id="profile-name"');
    expect(html).toContain('for="profile-bio"');
    expect(html).toMatch(/<textarea[^>]*id="profile-bio"/);
    expect(html).toContain('for="profile-skills"');
    expect(html).toMatch(/<textarea[^>]*id="profile-skills"/);
  });

  it("exposes profile completion as an accessible progressbar", () => {
    const html = renderToStaticMarkup(<ContributorProfileCard />);

    expect(html).toContain('role="progressbar"');
    expect(html).toContain('aria-label="Profile completion"');
    expect(html).toMatch(/aria-valuenow="\d+"/);
    expect(html).toContain('aria-valuemin="0"');
    expect(html).toContain('aria-valuemax="100"');
  });

  it("hides decorative status icons from assistive technology", () => {
    const html = renderToStaticMarkup(<ContributorProfileCard />);

    // Icons are rendered as inline SVGs and must be aria-hidden.
    expect(html).toContain('aria-hidden="true"');
    expect(html).not.toMatch(/<svg(?![^>]*aria-hidden="true")/);
  });
});
