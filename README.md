# abuzaid-adaptive-motion
Coach Abuzaid Open Source Labs — Experimental public alpha. Not production-ready.

Pure logical swipe classification and motion preference policy

Experimental gesture math, not a pointer-event handler or animation framework. The caller must handle scrolling, pointer cancellation, accessibility, keyboard equivalents and event coordination. Logical inline directions respect RTL. Reduced-motion policy sets duration to zero.

Node.js 20+, no runtime dependencies. Run npm test. Review security, documentation, license and test coverage before a stable release.

## Release status
This repository is an early open-source preview by Coach Abuzaid Open Source Labs. The current functionality is deliberately limited to the documented scope. Passing unit tests is not evidence of clinical safety, security certification, browser compatibility or production readiness. The previous alpha.2 is published on npm; alpha.3 publication is pending. No guarantees are made.

## License and attribution
Source code is licensed under Apache-2.0; see LICENSE and NOTICE. The Coach Abuzaid name and branding are not licensed for implying endorsement. Project website: https://coachabuzaid.uk.

## Alpha.3 changes
Rejects non-finite swipe velocity and adds RTL, ambiguity and exact-threshold coverage.
