import { execFileSync } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";

const root = "/Users/wanshuiwanqigaozhishang/Desktop/Figma_Use";
const pageName = "饿了么 / 商家详情重组";
const nodeName = "Eleme Detail / Material Rebuilt";
const screenshotPath = path.resolve(root, "runs", "final-check", "eleme-detail-material-rebuilt.png");
const summaryPath = path.resolve(root, "runs", "eleme-detail-material-rebuilt-summary.json");

const SEARCH_TEMPLATE_ID = "19:10717";
const TABS_COMPONENT_ID = "19:3737";
const SECTION_HEADER_COMPONENT_ID = "19:1983";
const BOTTOM_NAV_COMPONENT_ID = "19:3746";

function run(command, args) {
  return execFileSync(command, args, {
    cwd: root,
    encoding: "utf8",
    stdio: ["ignore", "pipe", "pipe"]
  });
}

function clearPage(name) {
  const script = `
(async () => {
  let page = figma.root.children.find(node => node.type === 'PAGE' && node.name === ${JSON.stringify(name)});
  if (!page) {
    page = figma.createPage();
    page.name = ${JSON.stringify(name)};
  }
  await figma.setCurrentPageAsync(page);
  for (const child of [...page.children]) child.remove();
  return JSON.stringify({ pageId: page.id, pageName: page.name });
})()
`;
  return run("figma-use", ["eval", script]);
}

function compose() {
  const script = `
(async () => {
  const rootNode = figma.currentPage.children.find(node => node.type === 'FRAME' && node.name === ${JSON.stringify(nodeName)});
  if (!rootNode) throw new Error('rebuilt frame not found');

  const setTextNodes = async (node, values) => {
    const texts = node.findAll(n => n.type === 'TEXT');
    for (let i = 0; i < texts.length && i < values.length; i += 1) {
      const textNode = texts[i];
      await figma.loadFontAsync(textNode.fontName);
      textNode.characters = values[i];
    }
  };

  const replaceSlot = async (slotName, builder) => {
    const slot = rootNode.findOne(node => node.name === slotName);
    if (!slot || slot.type !== 'FRAME') throw new Error('slot missing: ' + slotName);
    const replacement = await builder(slot);
    replacement.x = slot.x;
    replacement.y = slot.y;
    slot.parent.appendChild(replacement);
    slot.remove();
  };

  await replaceSlot('Rebuilt / Search Slot', async (slot) => {
    const template = await figma.getNodeByIdAsync(${JSON.stringify(SEARCH_TEMPLATE_ID)});
    if (!template || template.type !== 'FRAME') throw new Error('search template missing');
    const clone = template.clone();
    clone.name = 'Material / Search';
    clone.resize(slot.width, clone.height);
    await setTextNodes(clone, ['搜索店内商品、奶茶、小食']);
    return clone;
  });

  await replaceSlot('Rebuilt / Tabs Slot', async (slot) => {
    const component = await figma.getNodeByIdAsync(${JSON.stringify(TABS_COMPONENT_ID)});
    if (!component || component.type !== 'COMPONENT') throw new Error('tabs component missing');
    const instance = component.createInstance();
    instance.name = 'Material / Tabs';
    instance.resize(slot.width, instance.height);
    await setTextNodes(instance, ['点餐', '评价', '商家']);
    return instance;
  });

  await replaceSlot('Rebuilt / Section Header Slot', async (slot) => {
    const component = await figma.getNodeByIdAsync(${JSON.stringify(SECTION_HEADER_COMPONENT_ID)});
    if (!component || component.type !== 'COMPONENT') throw new Error('section header component missing');
    const instance = component.createInstance();
    instance.name = 'Material / Section Header';
    instance.resize(slot.width, instance.height);
    if (instance.componentProperties) {
      const textProp = Object.keys(instance.componentProperties).find(key => key.startsWith('Section Header'));
      if (textProp) instance.setProperties({ [textProp]: '招牌推荐' });
      else await setTextNodes(instance, ['招牌推荐']);
    } else {
      await setTextNodes(instance, ['招牌推荐']);
    }
    return instance;
  });

  await replaceSlot('Rebuilt / Bottom Nav Slot', async (slot) => {
    const component = await figma.getNodeByIdAsync(${JSON.stringify(BOTTOM_NAV_COMPONENT_ID)});
    if (!component || component.type !== 'COMPONENT') throw new Error('bottom nav component missing');
    const instance = component.createInstance();
    instance.name = 'Material / Bottom Nav';
    instance.resize(slot.width, instance.height);
    await setTextNodes(instance, ['首页', '会员', '订单', '购物车', '我的']);
    return instance;
  });

  figma.currentPage.selection = [rootNode];
  figma.viewport.scrollAndZoomIntoView([rootNode]);
  const result = JSON.stringify({ nodeId: rootNode.id, pageId: figma.currentPage.id, pageName: figma.currentPage.name });
  console.log(result);
  return result;
})()
`;
  return run("figma-use", ["eval", script]);
}

function queryRootFrame(name) {
  const output = run("figma-use", ["query", `//*[@name='${name}']`, "--json"]);
  const items = JSON.parse(output);
  const frame = items.find((item) => item.type === "FRAME" && item.name === name);
  if (!frame) throw new Error(`root frame missing: ${name}`);
  return frame;
}

function queryChildren(name) {
  const output = run("figma-use", ["query", `//*[@name='${name}']/*`, "--json"]);
  return JSON.parse(output);
}

function exportScreenshot(nodeId) {
  mkdirSync(path.dirname(screenshotPath), { recursive: true });
  execFileSync("figma-use", ["selection", "set", nodeId], { cwd: root, stdio: "inherit" });
  execFileSync("figma-use", ["viewport", "zoom-to-fit", nodeId], { cwd: root, stdio: "inherit" });
  execFileSync("figma-use", ["export", "node", nodeId, "--output", screenshotPath, "--scale", "1"], { cwd: root, stdio: "inherit" });
}

clearPage(pageName);
execFileSync("figma-use", ["page", "set", pageName], { cwd: root, stdio: "inherit" });
execFileSync("npm", ["run", "dev", "--", "figma", "render", "examples/figma/eleme-detail-material-rebuilt.figma.tsx", "--x", "40", "--y", "40"], {
  cwd: root,
  stdio: "inherit"
});

compose();
const rootFrame = queryRootFrame(nodeName);
const children = queryChildren(nodeName).filter((item) => typeof item.y === "number" && typeof item.height === "number");
const lastChildBottom = children.reduce((max, item) => Math.max(max, item.y + item.height), 0);
const bottomInset = rootFrame.height - lastChildBottom;
exportScreenshot(rootFrame.id);

const summary = {
  fileKey: "qNEyxvev4rH9Pj7oH8z3mR",
  page: {
    name: pageName,
    id: rootFrame.parentId
  },
  node: {
    id: rootFrame.id,
    name: rootFrame.name,
    width: rootFrame.width,
    height: rootFrame.height
  },
  heightAdaptation: {
    lastChildBottom,
    rootHeight: rootFrame.height,
    bottomInset,
    targetBottomInset: 20
  },
  components: [
    { id: SEARCH_TEMPLATE_ID, name: "Search bar", appliedAs: "search-slot-clone" },
    { id: TABS_COMPONENT_ID, name: "Nav items=3", appliedAs: "tabs-instance" },
    { id: SECTION_HEADER_COMPONENT_ID, name: "Building Blocks / Section header", appliedAs: "section-header-instance" },
    { id: BOTTOM_NAV_COMPONENT_ID, name: "Nav items=5", appliedAs: "bottom-nav-instance" }
  ],
  screenshotPath,
  notes: {
    method: "从空白页面重新组装，不克隆旧详情页",
    images: "继续沿用 elemeDetailSpec 里的现有图片",
    structure: "头部说明、搜索、商家摘要、活动提示、分段导航、商品列表、购物车栏、底部导航"
  }
};

writeFileSync(summaryPath, JSON.stringify(summary, null, 2) + "\n", "utf8");
process.stdout.write(JSON.stringify(summary, null, 2) + "\n");
