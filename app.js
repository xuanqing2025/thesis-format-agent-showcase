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

const caseStates = {
  modify: {
    sourceMeta: "模板 + 论文 · 已脱敏虚构样例",
    sourceQuote: "“模板规定正文宋体小四、1.5 倍行距；论文当前为宋体五号、单倍行距。”",
    judgmentMeta: "把规则转换成可验证的差异",
    judgmentTitle: "存在明确差异，可以进入确认流程",
    judgmentText: "页边距、正文和表题存在可定位差异；公式与复杂对象默认保护。",
    outputMeta: "结构化输出 · 可验证的 Word 交付",
    outputTitle: "生成候选 Word，确认后交付",
    outputText: "完成内容数量、对象结构、分页和逐页视觉检查后，提供可下载文件。",
    proof: "适合展示完整修改闭环",
  },
  preserve: {
    sourceMeta: "模板 + 已规范论文 · 已脱敏虚构样例",
    sourceQuote: "“复核页边距、标题、正文、表题和分页后，论文当前格式已满足全部确认规则。”",
    judgmentMeta: "只修改不合规项",
    judgmentTitle: "没有可安全修改的格式差异",
    judgmentText: "规则已经满足，继续重写文档只会增加分页和复杂对象变化风险。",
    outputMeta: "零修改交付 · 字节一致证据",
    outputTitle: "保留原稿，不制造无意义变更",
    outputText: "返回检测结论、校验摘要和原文件，证明未发生内容或格式重写。",
    proof: "适合验证零修改保护模式",
  },
  handoff: {
    sourceMeta: "旧版 .doc + 修订记录 · 风险演示",
    sourceQuote: "“文件包含无法稳定映射的旧版对象和修订记录，自动修改可能改变原始布局。”",
    judgmentMeta: "风险优先于自动完成",
    judgmentTitle: "当前任务必须停止并转人工介入",
    judgmentText: "自动流程保留原文件，不绕过门槛；只输出阻断原因、影响范围和人工操作建议。",
    outputMeta: "异常报告 · 人工兜底清单",
    outputTitle: "不生成伪成功的 Word 文件",
    outputText: "由用户明确授权人工处理后，再在独立流程中修改并重新执行交付验证。",
    proof: "适合展示停止条件和人工兜底",
  },
};

let currentState = 0;

const agentContent = document.querySelector("#agent-content");
const nextButton = document.querySelector("#next-step");
const resetButton = document.querySelector("#reset-demo");
const previewState = document.querySelector("#preview-state");
const downloadSample = document.querySelector("#download-sample");
const scanOverlay = document.querySelector("#scan-overlay");
const conversation = document.querySelector("#conversation");
const caseTabs = document.querySelectorAll(".case-tab");
const caseSourceMeta = document.querySelector("#case-source-meta");
const caseSourceQuote = document.querySelector("#case-source-quote");
const caseJudgmentMeta = document.querySelector("#case-judgment-meta");
const caseJudgmentTitle = document.querySelector("#case-judgment-title");
const caseJudgmentText = document.querySelector("#case-judgment-text");
const caseOutputMeta = document.querySelector("#case-output-meta");
const caseOutputTitle = document.querySelector("#case-output-title");
const caseOutputText = document.querySelector("#case-output-text");
const caseProof = document.querySelector("#case-proof");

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

function renderCase(caseName) {
  const state = caseStates[caseName];
  if (!state) {
    return;
  }

  caseSourceMeta.textContent = state.sourceMeta;
  caseSourceQuote.textContent = state.sourceQuote;
  caseJudgmentMeta.textContent = state.judgmentMeta;
  caseJudgmentTitle.textContent = state.judgmentTitle;
  caseJudgmentText.textContent = state.judgmentText;
  caseOutputMeta.textContent = state.outputMeta;
  caseOutputTitle.textContent = state.outputTitle;
  caseOutputText.textContent = state.outputText;
  caseProof.textContent = state.proof;

  caseTabs.forEach((tab) => {
    const selected = tab.dataset.case === caseName;
    tab.classList.toggle("active", selected);
    tab.setAttribute("aria-selected", String(selected));
    tab.tabIndex = selected ? 0 : -1;
  });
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

caseTabs.forEach((tab) => {
  tab.addEventListener("click", () => renderCase(tab.dataset.case));
});

drawIcons();
