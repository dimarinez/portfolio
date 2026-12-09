const fs = require("node:fs");
const vm = require("node:vm");
const assert = require("node:assert/strict");
const source = fs
  .readFileSync(
    require("node:path").join(
      __dirname,
      "../src/app/page-transition-script.ts",
    ),
    "utf8",
  )
  .replace(
    "export const pageTransitionScript =",
    "globalThis.pageTransitionScript =",
  );
const extract = {};
vm.runInNewContext(source, extract);
const deferred = () => {
  let resolve, reject;
  const promise = new Promise((a, b) => {
    resolve = a;
    reject = b;
  });
  return { promise, resolve, reject };
};
function element(top = 0, width = 200, height = 100) {
  return {
    style: {
      removeProperty(name) {
        if (name === "view-transition-name") delete this.viewTransitionName;
      },
    },
    getBoundingClientRect() {
      return { left: 0, right: width, top, bottom: top + height };
    },
  };
}
function environment({
  url = "https://www.dillonmarinez.com/work/pga",
  from = "https://www.dillonmarinez.com/",
  reduced = false,
  navigation = true,
} = {}) {
  const events = {},
    root = { dataset: {} },
    media = {
      matches: reduced,
      addEventListener(type, fn) {
        this[type] = fn;
      },
    },
    header = element(),
    candidates = {};
  const context = {
    URL,
    innerWidth: 390,
    innerHeight: 844,
    location: { href: url, origin: new URL(url).origin },
    document: {
      documentElement: root,
      querySelector() {
        return header;
      },
      querySelectorAll(selector) {
        return candidates[selector] || [];
      },
    },
    matchMedia: () => media,
    addEventListener(type, fn) {
      events[type] = fn;
    },
    window: navigation
      ? { navigation: { activation: { from: { url: from } } } }
      : {},
  };
  vm.runInNewContext(extract.pageTransitionScript, context);
  return { events, root, media, header, candidates };
}
function transition() {
  const ready = deferred(),
    finished = deferred();
  return {
    ready,
    finished,
    skipCount: 0,
    api: {
      ready: ready.promise,
      finished: finished.promise,
      skipTransition() {
        this.skipCount = (this.skipCount || 0) + 1;
      },
    },
  };
}
const tick = () => new Promise((resolve) => setImmediate(resolve));
const tests = [];
const test = async (name, fn) => {
  try {
    await fn();
    tests.push({ name, result: "PASS" });
  } catch (error) {
    tests.push({ name, result: "FAIL", error: error.message });
  }
};
(async () => {
  await test("incoming names clear at ready; entering marker persists until finished", async () => {
    const e = environment(),
      t = transition(),
      title = element(),
      art = element(200);
    e.candidates['[data-project-title="pga"]'] = [title];
    e.candidates['[data-project-artwork="pga"]'] = [art];
    e.events.pagereveal({ viewTransition: t.api });
    assert.equal(title.style.viewTransitionName, "project-title");
    assert.equal(art.style.viewTransitionName, "project-artwork");
    t.ready.resolve();
    await tick();
    assert.equal(title.style.viewTransitionName, undefined);
    assert.equal(e.root.dataset.pageTransition, "entering");
    t.finished.resolve();
    await tick();
    assert.equal(e.root.dataset.pageTransition, undefined);
    assert.equal(e.header.style.viewTransitionName, undefined);
  });
  await test("outgoing names persist through ready and clear on finished", async () => {
    const e = environment({ url: "https://www.dillonmarinez.com/" }),
      t = transition(),
      title = element();
    e.candidates['[data-project-title="pga"]'] = [title];
    e.events.pageswap({
      viewTransition: t.api,
      activation: { entry: { url: "https://www.dillonmarinez.com/work/pga" } },
    });
    t.ready.resolve();
    await tick();
    assert.equal(title.style.viewTransitionName, "project-title");
    assert.equal(e.root.dataset.pageTransition, "leaving");
    t.finished.resolve();
    await tick();
    assert.equal(title.style.viewTransitionName, undefined);
    assert.equal(e.root.dataset.pageTransition, undefined);
  });
  await test("duplicate project candidates select greatest visible area only", async () => {
    const e = environment(),
      t = transition(),
      small = element(800, 100, 100),
      large = element(100, 200, 200),
      offscreen = element(900, 390, 300);
    e.candidates['[data-project-artwork="pga"]'] = [small, offscreen, large];
    e.events.pagereveal({ viewTransition: t.api });
    assert.equal(large.style.viewTransitionName, "project-artwork");
    assert.equal(small.style.viewTransitionName, undefined);
    assert.equal(offscreen.style.viewTransitionName, undefined);
    t.ready.resolve();
    t.finished.resolve();
    await tick();
  });
  await test("missing activation and Navigation API do not throw", async () => {
    const e = environment({
        url: "https://www.dillonmarinez.com/",
        navigation: false,
      }),
      t = transition();
    e.events.pagereveal({ viewTransition: t.api });
    e.events.pageswap({});
    t.ready.resolve();
    t.finished.resolve();
    await tick();
    const u = transition();
    e.events.pageswap({ viewTransition: u.api });
    u.ready.resolve();
    u.finished.resolve();
    await tick();
  });
  await test("missing transition leaves DOM untouched", async () => {
    const e = environment();
    e.events.pagereveal({});
    e.events.pageswap({});
    assert.deepEqual(e.root.dataset, {});
    assert.equal(e.header.style.viewTransitionName, undefined);
  });
  await test("reduced motion at entry skips without naming elements", async () => {
    const e = environment({ reduced: true }),
      t = transition();
    e.events.pagereveal({ viewTransition: t.api });
    assert.equal(t.api.skipCount, 1);
    assert.deepEqual(e.root.dataset, {});
    assert.equal(e.header.style.viewTransitionName, undefined);
    t.ready.resolve();
    t.finished.resolve();
    await tick();
  });
  await test("reduced motion changed after ready still skips active transition", async () => {
    const e = environment(),
      t = transition();
    e.events.pagereveal({ viewTransition: t.api });
    t.ready.resolve();
    await tick();
    e.media.matches = true;
    e.media.change();
    assert.equal(t.api.skipCount, 1);
    t.finished.resolve();
    await tick();
    e.media.change();
    assert.equal(t.api.skipCount, 1);
  });
  await test("rejected ready on outgoing transition is handled; finished cleans", async () => {
    const errors = [];
    const onError = (reason) => errors.push(reason);
    process.on("unhandledRejection", onError);
    try {
      const e = environment(),
        t = transition();
      e.events.pageswap({
        viewTransition: t.api,
        activation: { entry: { url: "https://www.dillonmarinez.com/" } },
      });
      t.ready.reject(new Error("skipped"));
      t.finished.resolve();
      await tick();
      assert.equal(errors.length, 0);
      assert.equal(e.root.dataset.pageTransition, undefined);
      assert.equal(e.header.style.viewTransitionName, undefined);
    } finally {
      process.off("unhandledRejection", onError);
    }
  });
  await test("rejected ready/finished on incoming transition are handled and cleaned", async () => {
    const errors = [];
    const onError = (reason) => errors.push(reason);
    process.on("unhandledRejection", onError);
    try {
      const e = environment(),
        t = transition();
      e.events.pagereveal({ viewTransition: t.api });
      t.ready.reject(new Error("skipped"));
      t.finished.reject(new Error("cancelled"));
      await tick();
      assert.equal(errors.length, 0);
      assert.equal(e.root.dataset.pageTransition, undefined);
      assert.equal(e.header.style.viewTransitionName, undefined);
    } finally {
      process.off("unhandledRejection", onError);
    }
  });
  await test("initial reduced-motion skip handles a rejected ready promise", async () => {
    const errors = [];
    const onError = (reason) => errors.push(reason);
    process.on("unhandledRejection", onError);
    try {
      const e = environment({ reduced: true }),
        t = transition();
      t.api.skipTransition = () => {
        t.ready.reject(new Error("skipTransition rejects ready"));
        t.finished.resolve();
      };
      e.events.pagereveal({ viewTransition: t.api });
      await tick();
      assert.equal(errors.length, 0);
    } finally {
      process.off("unhandledRejection", onError);
    }
  });
  console.log(JSON.stringify(tests, null, 2));
  if (tests.some((t) => t.result === "FAIL")) process.exitCode = 1;
})();
