const demoStates = [
  {
    stage: 0,
    preview: "等待检测",
    button: "开始检测",
    icon: "scan-search",
    html: `
      <p>示例文件已就绪。我会先检查文件完整性和用途，不会直接修改原文。</p>
    `,
  },
  {
    stage: 1,
    preview: "文件可读取",
    button: "提取格式要求",
    icon: "list-checks",
    html: `
      <p>文件检查完成。两份 Word 都能正常读取，未发现加密、宏或危险外部关系。</p>
      <div class="inspection-block">
        <div class="inspection-row"><span>清河大学论文模板.docx</span><span class="status-ok"><i data-lucide="circle-check"></i>模板</span></div>
        <div class="inspection-row"><span>校园数字学习行为研究.docx</span><span class="status-ok"><i data-lucide="circle-check"></i>论文</span></div>
      </div>
    `,
  },
  {
    stage: 2,
    preview: "格式清单已生成",
    button: "确认并继续",
    icon: "badge-check",
    html: `
      <p>已提取 6 类可执行格式要求。演示清单保留了来源，此时仍未修改论文。</p>
      <div class="checklist-block">
        <div class="checklist-row"><strong>页边距</strong><span>上下 2.54 cm，左右 3.17 cm</span><span class="source-tag">模板</span></div>
        <div class="checklist-row"><strong>一级标题</strong><span>黑体小二，居中，段前 18 pt</span><span class="source-tag">模板</span></div>
        <div class="checklist-row"><strong>正文</strong><span>宋体小四，1.5 倍行距，首行 2 字符</span><span class="source-tag">规范</span></div>
        <div class="checklist-row"><strong>表题</strong><span>宋体五号，置于表格上方</span><span class="source-tag">模板</span></div>
      </div>
      <div class="confirmation-code"><span>本次演示确认码</span><code>DEMO202608170001</code></div>
    `,
  },
  {
    stage: 3,
    preview: "正在修改与检查",
    button: "完成演示处理",
    icon: "play",
    html: `
      <p>清单已绑定。演示流程正在对比当前格式，只处理有明确差异的属性。</p>
      <div class="processing-list">
        <div class="processing-item done"><i data-lucide="circle-check"></i>建立内容与对象基线</div>
        <div class="processing-item done"><i data-lucide="circle-check"></i>比较已确认的格式属性</div>
        <div class="processing-item"><i data-lucide="loader-circle"></i>生成候选 Word 并执行逐页检查</div>
      </div>
    `,
  },
  {
    stage: 4,
    preview: "已通过交付检查",
    button: null,
    icon: null,
    html: `
      <p>演示处理完成。内容数量、对象结构和页面视觉检查均已通过。下方文件是虚构公开样例。</p>
      <div class="result-block">
        <div class="result-file">
          <i data-lucide="file-check-2"></i>
          <div><strong>改 校园数字学习行为研究.docx</strong><small>Word 文档 · 可公开下载</small></div>
          <a href="./assets/改 校园数字学习行为研究.docx" download>下载</a>
        </div>
      </div>
    `,
  },
];

let currentState = 0;

const agentContent = document.querySelector("#agent-content");
const nextButton = document.querySelector("#next-step");
const resetButton = document.querySelector("#reset-demo");
const previewState = document.querySelector("#preview-state");
const downloadSample = document.querySelector("#download-sample");
const scanOverlay = document.querySelector("#scan-overlay");
const conversation = document.querySelector("#conversation");

function drawIcons() {
  if (window.lucide) {
    window.lucide.createIcons({ attrs: { "aria-hidden": "true" } });
  }
}

function renderState() {
  const state = demoStates[currentState];
  const action = state.button
    ? `<div class="agent-actions"><button class="primary-button" id="next-step" type="button"><i data-lucide="${state.icon}"></i><span>${state.button}</span></button></div>`
    : "";

  agentContent.innerHTML = `${state.html}${action}`;
  previewState.textContent = state.preview;

  document.querySelectorAll(".stage-strip span").forEach((item, index) => {
    item.classList.toggle("active", index === state.stage);
    item.classList.toggle("complete", index < state.stage);
  });

  scanOverlay.classList.toggle("scanning", currentState === 1 || currentState === 3);
  downloadSample.classList.toggle("disabled", currentState !== 4);
  downloadSample.setAttribute("aria-disabled", String(currentState !== 4));

  const activeButton = document.querySelector("#next-step");
  if (activeButton) {
    activeButton.addEventListener("click", advanceDemo);
  }

  drawIcons();
  conversation.scrollTo({ top: conversation.scrollHeight, behavior: "smooth" });
}

function advanceDemo() {
  if (currentState < demoStates.length - 1) {
    currentState += 1;
    renderState();
  }
}

function resetDemo() {
  currentState = 0;
  renderState();
}

if (nextButton) {
  nextButton.addEventListener("click", advanceDemo);
}

resetButton.addEventListener("click", resetDemo);

downloadSample.addEventListener("click", (event) => {
  if (currentState !== 4) {
    event.preventDefault();
  }
});

drawIcons();
