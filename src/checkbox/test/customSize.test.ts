import { expect, fixture } from "@open-wc/testing";

import { Checkbox } from "../index";

const getMenuRect = async (container: HTMLElement) => {
  container.style.setProperty("--kuc-checkbox-menu-width", "300px");
  container.style.setProperty("--kuc-checkbox-menu-height", "100px");
  const el = await fixture(container);
  const menuEl = el.querySelector(
    ".kuc-checkbox__group__select-menu",
  ) as HTMLDivElement;
  return menuEl.getBoundingClientRect();
};

describe("Checkbox", () => {
  describe("custom width/height", () => {
    it("should match the set size when border is visible", async () => {
      const rect = await getMenuRect(new Checkbox({}));
      expect(rect.width).to.equal(300);
      expect(rect.height).to.equal(100);
    });

    it("should match the set size when border is hidden", async () => {
      const rect = await getMenuRect(new Checkbox({ borderVisible: false }));
      expect(rect.width).to.equal(300);
      expect(rect.height).to.equal(100);
    });
  });
});
