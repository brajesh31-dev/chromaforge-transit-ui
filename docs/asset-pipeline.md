# Artwork and asset pipeline

The [hero](visuals/transit-hero.svg) introduces the train, signal colors, and cel-light hierarchy. The [choreography plate](visuals/choreography.svg) documents layer relationships. Motion-ready SVG and styling live beside each control so a leaf does not require a shared icon archive, CDN, audio, or font. The original asset scope is in [NOTICE](../NOTICE).

## When a visual change is warranted

- Preserve existing material hierarchy: deep shadows separate planes; warm highlights show state or contact; neutral readings remain textual. A new shadow, glow, or gradient must serve the interaction rather than compete with it.
- Keep visual layers addressable independently. For a door, preserve separately animated leaves and threshold light. For a gauge, keep the drawing transform separate from the real range value.
- Use repository-relative paths. A Pages project site is not at the root of the domain. Visit both gallery and leaf routes in the built output.
- Test without remote assets, with motion reduced, and at small widths. Treat art as decorative unless an alternative is clearly required. Follow [Accessibility](accessibility.md) and [Choreography](choreography.md).
- If any new third-party element is proposed, record provenance and distribution terms before adding it. Keep required notices. The project MIT license is not an automatic license for imported material.

The static site allowlist includes published guidance and examples. Package allowlists are distinct; do not accidentally distribute demo scenery, fixture scripts, or confidential captures as consumers' dependencies.
