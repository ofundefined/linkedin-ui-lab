# Rendering Comparisons and Animated Previews

## Requirement
Comparisons must be easy to evaluate at a glance, and animated previews are preferred.

## Rendering Standard
Layout:
- Left panel: Option A
- Right panel: Option B
- Shared controls at top (play, pause, speed)
- Verdict strip at bottom

Technical baseline:
- Web previews: React + CSS animations
- Native previews: React Native + Reanimated/Lottie where useful
- Fixed viewport dimensions per comparison type

## Output Assets
For each comparison publish:
- MP4 (primary for LinkedIn)
- GIF (fallback teaser)
- PNG cover frame

## Export Guidance
Recommended flow:
1. Render web preview route per comparison
2. Capture short video loop (8-12 seconds)
3. Produce GIF teaser from the same source
4. Save assets under `assets/previews/<comparison-id>/`

## Visual Rules
- No flashy transitions that hide usability
- Keep neutral background and legible labels
- Use consistent typography and timing
- Ensure both options receive equal exposure time

## Accessibility Notes
- Respect reduced motion when building component demos
- Ensure color contrast in both variants
- Include short alt-style descriptions in post text

## Suggested Tooling
- Playwright for automated capture
- FFmpeg for MP4/GIF conversion
- Figma templates for thumbnails and covers
