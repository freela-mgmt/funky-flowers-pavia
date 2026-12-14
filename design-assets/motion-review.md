# Motion review

Direct browser inspection, not a test suite.

| Before / source behavior | After / verified implementation | Why |
| --- | --- | --- |
|800ms entrance,400ms delay,50px translateY+opacity | Same source values; final classes clear on animationend, opacity1 and zero persistent animations | Preserve effect and stable final paint |
|200ms fullwidth left drawer below56px |390×788 panel at0,56; body lock; Escape and focus restore; reduced zero animations | Preserve measured navigation |
|Splide3.6.12,300ms ease-in-out | Exact source library isolated by slider port/adapter/factory; occasion moves344px desktop at end clamp and269.078mobile | Preserve carousel behavior and responsive sizes |
|600ms image crossfade /800ms action opacity | CSS hover-gated; focus/touch actions stay available | Preserve effect without touch-only hiding |
|Static-to-fixed header removes flow | Sticky header keeps source127/56 heights in flow | Prevent observed source layout jump |
|Footer plus/minus swap | Instant details toggle, expanded contact content inspected | No invented extra animation |

Reduced-motion content stays fully readable with zero animations. Initial locator screenshots of completed forwards-fill animations hid text despite viewport/computed opacity1; regular viewport capture proved actual content visible. Completion classes are now removed after the unchanged entrance, and final section captures show settled text. No parallax,3D, invented autoplay or promotional signup form. Native original video playback/unload evidence is in final/verification.json and desktop-video-decoded.json.
