// Run with Node, playwright-core on the module path and Google Chrome installed.
const assert = require("node:assert/strict");
const { pathToFileURL } = require("node:url");
const { chromium } = require("playwright-core");
const common = [
  "Requirements",
  "Documents",
  "Scenarios",
  "Glossary",
  "Traceability",
];
const cases = {
  client: ["Requirements", "Requests"],
  functional: ["Documents", "Requests", "Findings"],
  po: ["Requests", "Requests", "Findings"],
  dev: ["Implementation", "Implementation", "Technical tasks", "Findings"],
  qa: ["Test cases", "Test cases", "Executions", "Evidence", "Findings"],
  pm: [
    "Dashboard",
    "Dashboard",
    "Progress",
    "Delivery risks",
    "Requests",
    "Findings",
  ],
};
async function run() {
  const browser = await chromium.launch({ channel: "chrome" });
  try {
    const p = await browser.newPage();
    p.setDefaultTimeout(4000);
    const errors = [];
    p.on("pageerror", (error) => errors.push(error.message));
    await p.goto(
      pathToFileURL(require.resolve("../docs/demo/index.html")).href,
    );
    const role = (value) => p.selectOption("#profile", value);
    const menu = (name) => p.click('[data-page="' + name + '"]');
    const click = (name) =>
      p.getByRole("button", { name, exact: true }).first().click();
    const first = () => p.locator("#collection button").first().click();
    const visible = async (selector, expected) =>
      assert.equal(
        await p.locator(selector).first().isVisible(),
        expected,
        selector,
      );
    for (const [id, [landing, ...extra]] of Object.entries(cases)) {
      await role(id);
      assert.equal(await p.textContent("#pageTitle"), landing);
      const pages = await p
        .locator("#menu button:visible")
        .evaluateAll((nodes) => nodes.map((n) => n.dataset.page));
      assert.deepEqual(pages.sort(), [...common, ...extra].sort());
      for (const name of pages) {
        await menu(name);
        const description = p.locator("p#pageDescription");
        await visible("#pageDescription", true);
        const english = await description.innerText();
        assert.ok(english.trim());
        await p.selectOption("#lang", "es");
        const spanish = await description.innerText();
        assert.ok(spanish.trim() && spanish !== english);
        await p.selectOption("#lang", "en");
        assert.equal(await p.textContent("#pageTitle"), name);
        await visible(
          name === "Requirements" ? "#requirements" : "#collection > div",
          true,
        );
        if (["Requests", "Glossary", "Findings"].includes(name)) {
          await visible(
            '#collection button:text("Edit ")',
            name === "Requests"
              ? id !== "pm"
              : name === "Glossary"
                ? id === "functional"
                : id === "qa",
          );
        }
        if (["Documents", "Scenarios"].includes(name)) {
          await first();
          await visible("#panel textarea", id === "functional");
          await visible(
            '#panel button:text("review")',
            id === "client" || (name === "Scenarios" && id === "po"),
          );
        }
      }
      await menu("Requirements");
      await click("Overview");
      await visible("#panel .primary", ["client", "po"].includes(id));
      await visible(
        '#panel button:text("Edit requirement")',
        id === "functional",
      );
      console.log(id, pages.length, "pages and permissions passed");
    }
    await role("client");
    const counts = async (...values) =>
      assert.deepEqual(
        await p.locator(".client-task strong").allTextContents(),
        values,
      );
    await counts("1", "2", "1");
    assert.doesNotMatch(await p.innerText(".summary"), /DEV|QA/);
    await p.locator(".client-task").first().click();
    await p.locator("#collection > div").last().locator("button").click();
    await click("Record review (demo)");
    assert.equal(await p.innerText("#pageTitle"), "Documents");
    assert.match(await p.innerText("#panel pre"), /REQ-USR-03/);
    await visible("#requirements", false);
    await click("← Back to list");
    assert.equal(await p.locator("#collection > div").count(), 3);
    await menu("Requirements");
    await counts("0", "2", "1");
    await p.locator(".client-task").nth(1).click();
    await p.locator("#collection > div").nth(1).locator("button").click();
    await click("Record review (demo)");
    assert.equal(await p.innerText("#pageTitle"), "Scenarios");
    assert.match(await p.innerText("#panel pre"), /EFS-USR-02/);
    await visible("#requirements", false);
    await click("← Back to list");
    assert.equal(await p.locator("#collection > div").count(), 3);
    await menu("Requirements");
    await counts("0", "1", "1");
    await p.selectOption("#lang", "es");
    await counts("1", "2", "1");
    await p.selectOption("#lang", "en");
    await p.locator(".client-task").last().click();
    await click("USR-03 · Deactivate user");
    assert.equal(await p.innerText("#pageTitle"), "Requests");
    await visible("#requirements", false);
    assert.match(await p.innerText("#collection"), /AC-USR-03/);
    await click("Confirm request");
    await click("← Back to list");
    assert.equal(await p.locator("#collection > div").count(), 3);
    await menu("Requirements");
    await counts("0", "1", "0");
    await role("functional");
    await first();
    await p.fill("#panel textarea", "id: REQ-USR-01\nintent: Updated");
    await click("Save draft");
    assert.equal(await p.innerText("#pageTitle"), "Documents");
    await menu("Requirements");
    assert.match(
      await p.innerText("#register tr:first-child"),
      /Awaiting approval.*Not started.*Pending/s,
    );
    await role("client");
    await click("YAML");
    assert.match(await p.innerText("#panel pre"), /Updated/);
    await click("Overview");
    await click("Simulate stakeholder approval");
    await role("dev");
    await first();
    await click("Simulate implementation complete");
    await role("qa");
    await menu("Executions");
    await first();
    await click("Simulate passing verification");
    await menu("Evidence");
    assert.match(await p.innerText("#collection"), /Illustrative pass/);
    await p.setViewportSize({ width: 390, height: 800 });
    await p.click("#openRail");
    await p.selectOption("#accountProfile", "pm");
    assert.equal(await p.textContent("#pageTitle"), "Dashboard");
    await p.click("#openRail");
    await menu("Delivery risks");
    assert.equal(await p.locator("#collection > div").count(), 2);
    assert(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
    assert.deepEqual(errors, []);
    console.log(
      "Draft, approval, DEV, QA, evidence and mobile navigation passed",
    );
  } finally {
    await browser.close();
  }
}
run().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
