# abuzaid-adaptive-motion
Coach Abuzaid Open Source Labs — Stable Node.js API for the limited documented scope.

Pure logical swipe classification and motion preference policy

Gesture math, not a pointer-event handler or animation framework. The caller must handle scrolling, pointer cancellation, accessibility, keyboard equivalents and event coordination. Logical inline directions respect RTL. Reduced-motion policy sets duration to zero.

Node.js 20+, no runtime dependencies. Run npm test. Review integration requirements before production use.

## Release status

Pure logical swipe classification and duration preference arithmetic. Does not implement native gestures, event handling, rendering, accessibility or animations.

Scope: stable public functions for the narrow documented API, not a certification of a complete application or independent security or clinical validation. Source logic unchanged from qualified alpha.3. Tested on Windows, Linux and macOS with Node 20, 22 and 24; Node 20 is a legacy compatibility test, use a currently supported runtime. Browser smoke checks on Chrome and Edge only; no claim of native device support.

Qualification: https://github.com/coachabuzaid-spec/abuzaid-intelligent-training-system/actions/runs/47681002368

Local source screening, artifact integrity and targeted adversarial checks passed. Future changes will follow semantic versioning for the documented API. No production guarantees. Use bounded inputs; callers own security boundaries and integration testing.

Installation from this GitHub release: npm install https://github.com/coachabuzaid-spec/abuzaid-adaptive-motion/releases/download/v1.0.0/abuzaid-adaptive-motion-1.0.0.tgz
Registry publication is separate and not yet confirmed.


## License and attribution
Source code is licensed under Apache-2.0; see LICENSE and NOTICE. The Coach Abuzaid name and branding are not licensed for implying endorsement. Project website: https://coachabuzaid.uk.

## Alpha.3 changes
Rejects non-finite swipe velocity and adds RTL, ambiguity and exact-threshold coverage.

## 1.1.0-beta.1: classifyTrace validates bounded chronological pointer samples and suppresses cancelled or inefficient/reversing gestures. No DOM listener, pointer capture or scroll prevention is included; host integration must decide those policies.
