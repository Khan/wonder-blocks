import {beforeEach, rs} from "@rstest/core";
import {StyleSheetTestUtils} from "aphrodite";
import {Headers, Request, Response} from "undici";

import {mockRequestAnimationFrame} from "../../utils/testing/mock-request-animation-frame";

// Inline Aphrodite styles into the `style` attribute, so snapshots show them.
// See `processStyleList` in wonder-blocks-core.
(globalThis as any).SNAPSHOT_INLINE_APHRODITE = true;

StyleSheetTestUtils.suppressStyleInjection();

// Testing Library looks for a `jest` global to find out whether fake timers
// are on, and calls `jest.advanceTimersByTime()` to move them forward while
// it waits (e.g. in `waitFor`). Without it, `waitFor` never resolves when a
// test uses fake timers. Give it the one function it needs from `rs`.
(globalThis as any).jest = {
    advanceTimersByTime: (ms: number) => rs.advanceTimersByTime(ms),
};

// React Router v6 data routers (createMemoryRouter) need the Fetch API
// `Request`/`Response`/`Headers` to run route `loader`s.
//
// The jsdom environment exposes Node's native fetch classes, but those check
// signals against Node's own `AbortSignal`, and from Node 24 the native
// `Request` rejects jsdom's ("Expected signal to be an instance of
// AbortSignal"), which breaks every data router navigation. undici is the
// implementation Node's own fetch globals come from; imported here, it runs
// in the test realm, so it accepts jsdom's `AbortSignal` and otherwise
// matches native behavior.
//
// Some tests delete these globals to check what happens without them, so
// put them back before each test.
const attachFetchGlobals = () => {
    Object.assign(globalThis, {Request, Response, Headers});
};
attachFetchGlobals();

beforeEach(() => {
    attachFetchGlobals();
    mockRequestAnimationFrame();
});
