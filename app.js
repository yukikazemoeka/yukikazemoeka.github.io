/**
 * 1-bit 复古操作系统 × PC-98 终端博客逻辑 (app.js)
 * 严格单色双调像素图标 + 四套 1-bit 调色板 + 本地/GitHub Pages 零依赖运行
 */

(function () {
  "use strict";

  const DATA = window.SITE_DATA || {
    profile: {},
    socials: [],
    projects: [],
    posts: []
  };

  /* 四套严格 1-bit 配色（对应三张参考图 + 反色夜视终端） */
  const PALETTES = [
    { key: "ice", label: "ICE-98", desc: "PC-98 冷青终端" },
    { key: "warm", label: "WARM-1B", desc: "日系暖米抖动" },
    { key: "mac", label: "MAC-B&W", desc: "经典黑白系统" },
    { key: "invert", label: "CRT-INV", desc: "反色夜视终端" }
  ];

  /* ============================================================
     纯 1-bit 单色像素 SVG 图标库 (严格使用 var(--ink) / var(--paper-bright))
     ============================================================ */
  const PIXEL_ICONS = {
    // 默认内置 PC-98 风格 1-bit 单色像素肖像（32x32 精细像素画）
    defaultAvatar: `
      <svg viewBox="0 0 32 32" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg">
        <!-- 深色太空/暗室背景 -->
        <rect width="32" height="32" fill="var(--ink)"/>
        <!-- 1-bit 抖动星点背景 -->
        <rect x="3" y="4" width="1" height="1" fill="var(--paper-bright)"/>
        <rect x="7" y="2" width="1" height="1" fill="var(--paper-bright)"/>
        <rect x="26" y="5" width="1" height="1" fill="var(--paper-bright)"/>
        <rect x="28" y="10" width="1" height="1" fill="var(--paper-bright)"/>
        <rect x="4" y="12" width="1" height="1" fill="var(--paper-bright)"/>
        <rect x="24" y="3" width="1" height="1" fill="var(--paper-bright)"/>
        <rect x="2" y="20" width="1" height="1" fill="var(--paper-bright)"/>
        <rect x="29" y="18" width="1" height="1" fill="var(--paper-bright)"/>
        <!-- 头发外轮廓（浅色填充） -->
        <rect x="11" y="4" width="10" height="2" fill="var(--paper-bright)"/>
        <rect x="9" y="6" width="14" height="3" fill="var(--paper-bright)"/>
        <rect x="8" y="9" width="16" height="10" fill="var(--paper-bright)"/>
        <rect x="7" y="12" width="2" height="8" fill="var(--paper-bright)"/>
        <rect x="23" y="12" width="2" height="8" fill="var(--paper-bright)"/>
        <rect x="8" y="19" width="4" height="3" fill="var(--paper-bright)"/>
        <rect x="20" y="19" width="4" height="3" fill="var(--paper-bright)"/>
        <!-- 头发内阴影线条（营造 PC-98 线稿层次） -->
        <rect x="10" y="6" width="1" height="3" fill="var(--ink)"/>
        <rect x="21" y="6" width="1" height="3" fill="var(--ink)"/>
        <rect x="9" y="10" width="1" height="9" fill="var(--ink)"/>
        <rect x="22" y="10" width="1" height="9" fill="var(--ink)"/>
        <rect x="14" y="5" width="1" height="3" fill="var(--ink)"/>
        <rect x="17" y="6" width="1" height="3" fill="var(--ink)"/>
        <!-- 刘海分界线 -->
        <rect x="11" y="9" width="2" height="2" fill="var(--ink)"/>
        <rect x="15" y="8" width="2" height="2" fill="var(--ink)"/>
        <rect x="19" y="9" width="2" height="2" fill="var(--ink)"/>
        <!-- 脸部轮廓线 -->
        <rect x="11" y="11" width="10" height="7" fill="var(--paper-bright)"/>
        <rect x="12" y="18" width="8" height="2" fill="var(--paper-bright)"/>
        <rect x="11" y="17" width="1" height="2" fill="var(--ink)"/>
        <rect x="20" y="17" width="1" height="2" fill="var(--ink)"/>
        <rect x="12" y="19" width="2" height="1" fill="var(--ink)"/>
        <rect x="18" y="19" width="2" height="1" fill="var(--ink)"/>
        <rect x="14" y="20" width="4" height="1" fill="var(--ink)"/>
        <!-- 眼睛（平静终端角色神态） -->
        <rect x="12" y="13" width="3" height="1" fill="var(--ink)"/>
        <rect x="17" y="13" width="3" height="1" fill="var(--ink)"/>
        <rect x="13" y="14" width="2" height="1" fill="var(--ink)"/>
        <rect x="17" y="14" width="2" height="1" fill="var(--ink)"/>
        <!-- 鼻尖与嘴 -->
        <rect x="15" y="16" width="1" height="1" fill="var(--ink)"/>
        <rect x="14" y="18" width="4" height="1" fill="var(--ink)"/>
        <!-- 脖子 -->
        <rect x="14" y="21" width="4" height="2" fill="var(--paper-bright)"/>
        <rect x="14" y="21" width="4" height="1" fill="var(--ink)"/>
        <!-- 衬衫衣领与领带（呼应参考图1） -->
        <rect x="8" y="23" width="16" height="9" fill="var(--paper-bright)"/>
        <rect x="6" y="25" width="20" height="7" fill="var(--paper-bright)"/>
        <rect x="7" y="24" width="1" height="8" fill="var(--ink)"/>
        <rect x="24" y="24" width="1" height="8" fill="var(--ink)"/>
        <rect x="10" y="27" width="1" height="5" fill="var(--ink)"/>
        <rect x="21" y="27" width="1" height="5" fill="var(--ink)"/>
        <!-- 尖领与深色领带 -->
        <rect x="11" y="22" width="1" height="3" fill="var(--ink)"/>
        <rect x="20" y="22" width="1" height="3" fill="var(--ink)"/>
        <rect x="12" y="24" width="2" height="1" fill="var(--ink)"/>
        <rect x="18" y="24" width="2" height="1" fill="var(--ink)"/>
        <rect x="14" y="23" width="4" height="2" fill="var(--ink)"/>
        <rect x="15" y="25" width="2" height="7" fill="var(--ink)"/>
        <!-- 底部角落网格装饰 -->
        <rect x="2" y="29" width="2" height="1" fill="var(--paper-bright)"/>
        <rect x="28" y="29" width="2" height="1" fill="var(--paper-bright)"/>
      </svg>
    `,
    logo: `
      <svg viewBox="0 0 16 16" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg">
        <rect x="1" y="2" width="14" height="10" fill="currentColor"/>
        <rect x="3" y="4" width="10" height="6" fill="var(--paper-bright)"/>
        <rect x="4" y="5" width="2" height="2" fill="currentColor"/>
        <rect x="7" y="7" width="4" height="1" fill="currentColor"/>
        <rect x="5" y="12" width="6" height="2" fill="currentColor"/>
        <rect x="3" y="14" width="10" height="1" fill="currentColor"/>
      </svg>
    `,
    book: `
      <svg viewBox="0 0 16 16" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg">
        <rect x="2" y="2" width="12" height="12" fill="currentColor"/>
        <rect x="4" y="4" width="8" height="8" fill="var(--paper-bright)"/>
        <rect x="5" y="4" width="1" height="8" fill="currentColor"/>
        <rect x="7" y="5" width="4" height="1" fill="currentColor"/>
        <rect x="7" y="7" width="4" height="1" fill="currentColor"/>
        <rect x="7" y="9" width="3" height="1" fill="currentColor"/>
      </svg>
    `,
    gamepad: `
      <svg viewBox="0 0 16 16" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg">
        <rect x="1" y="4" width="14" height="8" fill="currentColor"/>
        <rect x="2" y="5" width="12" height="6" fill="var(--paper-bright)"/>
        <rect x="4" y="6" width="1" height="4" fill="currentColor"/>
        <rect x="3" y="7" width="3" height="2" fill="currentColor"/>
        <rect x="10" y="6" width="1" height="1" fill="currentColor"/>
        <rect x="12" y="8" width="1" height="1" fill="currentColor"/>
      </svg>
    `,
    camera: `
      <svg viewBox="0 0 16 16" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg">
        <rect x="5" y="3" width="6" height="2" fill="currentColor"/>
        <rect x="2" y="5" width="12" height="8" fill="currentColor"/>
        <rect x="3" y="6" width="10" height="6" fill="var(--paper-bright)"/>
        <rect x="6" y="7" width="4" height="4" fill="currentColor"/>
        <rect x="7" y="8" width="2" height="2" fill="var(--paper-bright)"/>
        <rect x="11" y="7" width="1" height="1" fill="currentColor"/>
      </svg>
    `,
    sparkles: `
      <svg viewBox="0 0 16 16" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg">
        <rect x="7" y="1" width="2" height="14" fill="currentColor"/>
        <rect x="1" y="7" width="14" height="2" fill="currentColor"/>
        <rect x="5" y="5" width="6" height="6" fill="currentColor"/>
        <rect x="7" y="7" width="2" height="2" fill="var(--paper-bright)"/>
      </svg>
    `,
    coffee: `
      <svg viewBox="0 0 16 16" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg">
        <rect x="5" y="2" width="1" height="2" fill="currentColor"/>
        <rect x="8" y="2" width="1" height="2" fill="currentColor"/>
        <rect x="3" y="5" width="8" height="8" fill="currentColor"/>
        <rect x="4" y="6" width="6" height="6" fill="var(--paper-bright)"/>
        <rect x="5" y="8" width="4" height="3" fill="currentColor"/>
        <rect x="11" y="6" width="2" height="5" fill="currentColor"/>
        <rect x="11" y="7" width="1" height="3" fill="var(--paper-bright)"/>
      </svg>
    `,
    music: `
      <svg viewBox="0 0 16 16" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="2" width="7" height="2" fill="currentColor"/>
        <rect x="6" y="4" width="2" height="8" fill="currentColor"/>
        <rect x="11" y="4" width="2" height="7" fill="currentColor"/>
        <rect x="3" y="10" width="5" height="3" fill="currentColor"/>
        <rect x="9" y="9" width="4" height="3" fill="currentColor"/>
      </svg>
    `,
    palette: `
      <svg viewBox="0 0 16 16" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg">
        <rect x="2" y="2" width="12" height="12" fill="currentColor"/>
        <rect x="3" y="3" width="10" height="10" fill="var(--paper-bright)"/>
        <rect x="5" y="5" width="2" height="2" fill="currentColor"/>
        <rect x="9" y="5" width="2" height="2" fill="currentColor"/>
        <rect x="5" y="9" width="2" height="2" fill="currentColor"/>
        <rect x="9" y="9" width="2" height="2" fill="currentColor"/>
      </svg>
    `,
    rocket: `
      <svg viewBox="0 0 16 16" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg">
        <rect x="7" y="1" width="2" height="2" fill="currentColor"/>
        <rect x="5" y="3" width="6" height="8" fill="currentColor"/>
        <rect x="6" y="4" width="4" height="6" fill="var(--paper-bright)"/>
        <rect x="7" y="5" width="2" height="2" fill="currentColor"/>
        <rect x="3" y="8" width="2" height="3" fill="currentColor"/>
        <rect x="11" y="8" width="2" height="3" fill="currentColor"/>
        <rect x="6" y="12" width="4" height="1" fill="currentColor"/>
        <rect x="7" y="13" width="2" height="2" fill="currentColor"/>
      </svg>
    `,
    github: `
      <svg viewBox="0 0 16 16" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg">
        <rect x="3" y="2" width="2" height="2" fill="currentColor"/>
        <rect x="11" y="2" width="2" height="2" fill="currentColor"/>
        <rect x="2" y="4" width="12" height="8" fill="currentColor"/>
        <rect x="4" y="6" width="2" height="2" fill="var(--paper-bright)"/>
        <rect x="10" y="6" width="2" height="2" fill="var(--paper-bright)"/>
        <rect x="6" y="9" width="4" height="1" fill="var(--paper-bright)"/>
        <rect x="5" y="12" width="6" height="2" fill="currentColor"/>
      </svg>
    `,
    bilibili: `
      <svg viewBox="0 0 16 16" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg">
        <rect x="4" y="2" width="2" height="2" fill="currentColor"/>
        <rect x="10" y="2" width="2" height="2" fill="currentColor"/>
        <rect x="2" y="4" width="12" height="9" fill="currentColor"/>
        <rect x="3" y="5" width="10" height="7" fill="var(--paper-bright)"/>
        <rect x="5" y="7" width="2" height="2" fill="currentColor"/>
        <rect x="9" y="7" width="2" height="2" fill="currentColor"/>
        <rect x="7" y="10" width="2" height="1" fill="currentColor"/>
      </svg>
    `,
    xiaohongshu: `
      <svg viewBox="0 0 16 16" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg">
        <rect x="2" y="2" width="12" height="12" fill="currentColor"/>
        <rect x="3" y="3" width="10" height="10" fill="var(--paper-bright)"/>
        <rect x="5" y="5" width="6" height="2" fill="currentColor"/>
        <rect x="5" y="8" width="4" height="2" fill="currentColor"/>
        <rect x="10" y="8" width="1" height="2" fill="currentColor"/>
      </svg>
    `,
    email: `
      <svg viewBox="0 0 16 16" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg">
        <rect x="1" y="3" width="14" height="10" fill="currentColor"/>
        <rect x="2" y="4" width="12" height="8" fill="var(--paper-bright)"/>
        <rect x="3" y="5" width="2" height="1" fill="currentColor"/>
        <rect x="11" y="5" width="2" height="1" fill="currentColor"/>
        <rect x="5" y="6" width="2" height="1" fill="currentColor"/>
        <rect x="9" y="6" width="2" height="1" fill="currentColor"/>
        <rect x="7" y="7" width="2" height="2" fill="currentColor"/>
      </svg>
    `,
    wechat: `
      <svg viewBox="0 0 16 16" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg">
        <rect x="2" y="3" width="9" height="7" fill="currentColor"/>
        <rect x="4" y="5" width="1" height="1" fill="var(--paper-bright)"/>
        <rect x="7" y="5" width="1" height="1" fill="var(--paper-bright)"/>
        <rect x="6" y="7" width="8" height="6" fill="currentColor"/>
        <rect x="7" y="8" width="6" height="4" fill="var(--paper-bright)"/>
        <rect x="8" y="9" width="1" height="1" fill="currentColor"/>
        <rect x="11" y="9" width="1" height="1" fill="currentColor"/>
      </svg>
    `,
    link: `
      <svg viewBox="0 0 16 16" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg">
        <rect x="2" y="6" width="5" height="4" fill="currentColor"/>
        <rect x="3" y="7" width="3" height="2" fill="var(--paper-bright)"/>
        <rect x="9" y="6" width="5" height="4" fill="currentColor"/>
        <rect x="10" y="7" width="3" height="2" fill="var(--paper-bright)"/>
        <rect x="6" y="7" width="4" height="2" fill="currentColor"/>
      </svg>
    `
  };

  /* ============================================================
     状态与通用工具
     ============================================================ */
  const state = {
    category: "全部",
    search: "",
    comfortFont: localStorage.getItem("pixel_os_comfort_font") === "1",
    avatarOneBit: localStorage.getItem("pixel_os_avatar_1bit") === "1",
    paletteIndex: 0
  };

  let toastTimer = null;

  function showToast(msg) {
    const el = document.getElementById("pixel-toast");
    if (!el) return;
    el.textContent = "[SYS] " + msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.classList.remove("show");
    }, 2200);
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function sanitizeUrl(url) {
    const trimmed = String(url || "").trim();
    if (!trimmed) return "#";
    if (/^(https?:|mailto:|#|\/|\.{1,2}\/)/i.test(trimmed)) return trimmed;
    if (!/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(trimmed)) return trimmed;
    return "#";
  }

  function estimateReadingTime(text) {
    const clean = String(text || "").replace(/\s+/g, "");
    const mins = Math.max(1, Math.ceil(clean.length / 320));
    return `${mins} MIN READ`;
  }

  async function copyText(text, successMsg) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      showToast(successMsg || "COPIED TO CLIPBOARD");
    } catch (err) {
      showToast("请手动复制: " + text);
    }
  }

  /* ============================================================
     增强版安全 Markdown 渲染器（全面支持 Obsidian 语法）
     支持：标题、表格、Callout 提示框、双链 [[A|B]]、公式、嵌套/宽松列表、代码块
     ============================================================ */
  function renderTex(tex, displayMode) {
    if (window.katex && typeof window.katex.renderToString === "function") {
      try {
        return window.katex.renderToString(tex, {
          displayMode: Boolean(displayMode),
          throwOnError: false
        });
      } catch (e) {
        return escapeHtml(tex);
      }
    }
    return escapeHtml(tex);
  }

  function renderPendingMath(root) {
    if (!window.katex || typeof window.katex.renderToString !== "function") return;
    const scope = root || document;
    scope.querySelectorAll(".math-block[data-tex], .math-inline[data-tex]").forEach((el) => {
      if (el.getAttribute("data-rendered") === "1") return;
      const tex = el.getAttribute("data-tex") || "";
      const isBlock = el.classList.contains("math-block");
      el.innerHTML = renderTex(tex, isBlock);
      el.setAttribute("data-rendered", "1");
    });
  }

  function renderMarkdown(md) {
    const raw = String(md || "").replace(/\r\n/g, "\n");
    const codeBlocks = [];
    const mathBlocks = [];

    // 1. 提取围栏代码块
    let text = raw.replace(/```([\w-]*)\n([\s\S]*?)```/g, (_, lang, code) => {
      const idx = codeBlocks.length;
      codeBlocks.push(
        `<pre><code class="lang-${escapeHtml(lang)}">${escapeHtml(code.replace(/\n$/, ""))}</code></pre>`
      );
      return `\n@@CODEBLOCK_${idx}@@\n`;
    });

    // 2. 提取独立公式块 $$...$$
    text = text.replace(/\$\$([\s\S]+?)\$\$/g, (_, tex) => {
      const idx = mathBlocks.length;
      const cleanTex = tex.trim();
      const rendered = renderTex(cleanTex, true);
      const doneAttr = window.katex ? ' data-rendered="1"' : "";
      mathBlocks.push(
        `<div class="math-block" data-tex="${escapeHtml(cleanTex)}"${doneAttr}>${rendered}</div>`
      );
      return `\n@@MATHBLOCK_${idx}@@\n`;
    });

    function parseInline(input) {
      let s = escapeHtml(input);
      const tokens = [];
      const stash = (html) => {
        const idx = tokens.length;
        tokens.push(html);
        return `@@TOK_${idx}@@`;
      };

      // 行内代码
      s = s.replace(/`([^`]+)`/g, (_, code) => stash(`<code>${code}</code>`));

      // 行内数学公式 $...$（避免误伤纯数字价格）
      s = s.replace(/\$([^$\n]+?)\$/g, (_, tex) => {
        const rawTex = tex
          .replace(/&amp;/g, "&")
          .replace(/&lt;/g, "<")
          .replace(/&gt;/g, ">")
          .replace(/&quot;/g, '"')
          .replace(/&#39;/g, "'");
        const rendered = renderTex(rawTex, false);
        const doneAttr = window.katex ? ' data-rendered="1"' : "";
        return stash(
          `<span class="math-inline" data-tex="${escapeHtml(rawTex)}"${doneAttr}>${rendered}</span>`
        );
      });

      // Obsidian 双链 [[target|label]] 或 [[term]]
      s = s.replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g, (_, _target, label) => {
        return stash(`<span class="wiki-term">${label}</span>`);
      });
      s = s.replace(/\[\[([^\]]+)\]\]/g, (_, term) => {
        return stash(`<span class="wiki-term">${term}</span>`);
      });

      // 图片 ![alt](src "title")
      s = s.replace(/!\[([^\]]*)\]\(([^)\s]+)(?:\s+(?:&quot;[^&]*&quot;|&#39;[^&]*&#39;))?\)/g, (_, alt, src) => {
        return stash(`<img src="${escapeHtml(sanitizeUrl(src))}" alt="${alt}" loading="lazy" />`);
      });

      // 链接 [label](url "optional title")
      s = s.replace(/\[([^\]]+)\]\(([^)\s]+)(?:\s+(?:&quot;[^&]*&quot;|&#39;[^&]*&#39;))?\)/g, (_, label, href) => {
        const safe = sanitizeUrl(href.replace(/&amp;/g, "&"));
        const external = /^https?:/i.test(safe) ? ' target="_blank" rel="noopener noreferrer"' : "";
        return stash(`<a href="${escapeHtml(safe)}"${external}>${label}</a>`);
      });

      // 加粗、删除线、斜体（支持 *text* 与学术引文 _text_）
      s = s.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
      s = s.replace(/~~([^~]+)~~/g, "<del>$1</del>");
      s = s.replace(/\*([^*]+)\*/g, "<em>$1</em>");
      s = s.replace(/(^|[\s(（])_([^_\n]+)_(?=[\s.,;:)）？。，；：]|$)/g, "$1<em>$2</em>");

      // 还原占位符（处理嵌套，如加粗里的双链或代码）
      for (let pass = 0; pass < 3 && s.includes("@@TOK_"); pass++) {
        s = s.replace(/@@TOK_(\d+)@@/g, (_, idx) => tokens[Number(idx)] || "");
      }
      return s;
    }

    function splitTableRow(line) {
      let row = line.trim();
      if (row.startsWith("|")) row = row.slice(1);
      if (row.endsWith("|")) row = row.slice(0, -1);
      return row.split("|").map((c) => c.trim());
    }

    function isTableSeparator(line) {
      const cells = splitTableRow(line);
      return cells.length > 0 && cells.every((c) => /^:?-{3,}:?$/.test(c));
    }

    function findNextNonEmpty(arr, startIdx) {
      let j = startIdx;
      while (j < arr.length && !arr[j].trim()) j++;
      return j;
    }

    function isBlockStarter(trimmedLine) {
      return /^(#{1,4}\s|>\s?|[-*+]\s+|\d+\.\s+|@@CODEBLOCK_\d+@@$|@@MATHBLOCK_\d+@@$|(-{3,}|\*{3,}|_{3,})$)/.test(
        trimmedLine
      );
    }

    const lines = text.split("\n");
    const html = [];
    let i = 0;

    while (i < lines.length) {
      const rawLine = lines[i];
      const trimmed = rawLine.trim();

      if (!trimmed) {
        i++;
        continue;
      }

      const cbMatch = trimmed.match(/^@@CODEBLOCK_(\d+)@@$/);
      if (cbMatch) {
        html.push(codeBlocks[Number(cbMatch[1])] || "");
        i++;
        continue;
      }

      const mbMatch = trimmed.match(/^@@MATHBLOCK_(\d+)@@$/);
      if (mbMatch) {
        html.push(mathBlocks[Number(mbMatch[1])] || "");
        i++;
        continue;
      }

      if (/^(-{3,}|\*{3,}|_{3,})$/.test(trimmed)) {
        html.push("<hr />");
        i++;
        continue;
      }

      const headingMatch = trimmed.match(/^(#{1,4})\s+(.+)$/);
      if (headingMatch) {
        const level = headingMatch[1].length;
        html.push(`<h${level}>${parseInline(headingMatch[2])}</h${level}>`);
        i++;
        continue;
      }

      // Markdown 表格（支持 Obsidian 空表头自动提升首行）
      if (
        trimmed.startsWith("|") &&
        i + 1 < lines.length &&
        lines[i + 1].trim().startsWith("|") &&
        isTableSeparator(lines[i + 1])
      ) {
        const headerCells = splitTableRow(lines[i]);
        i += 2;
        const bodyRows = [];
        while (i < lines.length && lines[i].trim().startsWith("|")) {
          bodyRows.push(splitTableRow(lines[i]));
          i++;
        }

        let head = headerCells;
        let rows = bodyRows;
        const isBlankHeader = head.every((c) => !c.trim());
        if (isBlankHeader && rows.length > 0) {
          head = rows[0];
          rows = rows.slice(1);
        }

        const theadHtml = `<thead><tr>${head.map((c) => `<th>${parseInline(c)}</th>`).join("")}</tr></thead>`;
        const tbodyHtml = rows.length
          ? `<tbody>${rows
              .map((r) => `<tr>${r.map((c) => `<td>${parseInline(c)}</td>`).join("")}</tr>`)
              .join("")}</tbody>`
          : "";

        html.push(`<div class="table-wrap"><table>${theadHtml}${tbodyHtml}</table></div>`);
        continue;
      }

      // 引用块 & Obsidian Callout (> [!type] 标题)
      if (/^>\s?/.test(trimmed)) {
        const quoteLines = [];
        while (i < lines.length && /^>\s?/.test(lines[i].trim())) {
          quoteLines.push(lines[i].trim().replace(/^>\s?/, ""));
          i++;
        }

        const calloutMatch = quoteLines[0] && quoteLines[0].match(/^\[!([a-zA-Z0-9_-]+)\]\s*(.*)$/);
        if (calloutMatch) {
          const typeKey = calloutMatch[1].toLowerCase();
          const badgeMap = {
            abstract: "ABSTRACT",
            info: "INFO",
            tip: "TIP",
            example: "DATA",
            question: "QUERY",
            warning: "WARN",
            note: "NOTE",
            quote: "QUOTE"
          };
          const badge = badgeMap[typeKey] || typeKey.toUpperCase();
          const titleText = calloutMatch[2] || badge;
          const innerHtml = renderMarkdown(quoteLines.slice(1).join("\n"));
          html.push(
            `<div class="callout callout-${escapeHtml(typeKey)}">` +
              `<div class="callout-title"><span class="callout-badge">${escapeHtml(badge)}</span><span>${parseInline(titleText)}</span></div>` +
              `<div class="callout-body">${innerHtml}</div>` +
            `</div>`
          );
        } else {
          html.push(`<blockquote>${renderMarkdown(quoteLines.join("\n"))}</blockquote>`);
        }
        continue;
      }

      // 无序列表（支持 Obsidian 宽松空行与缩进子列表）
      if (/^[-*+]\s+/.test(trimmed)) {
        const baseIndent = rawLine.match(/^(\s*)/)[1].length;
        const items = [];
        while (i < lines.length) {
          const nextIdx = findNextNonEmpty(lines, i);
          if (nextIdx >= lines.length) break;
          const nextRaw = lines[nextIdx];
          const nextTrim = nextRaw.trim();
          const nextIndent = nextRaw.match(/^(\s*)/)[1].length;
          if (!/^[-*+]\s+/.test(nextTrim) || nextIndent < baseIndent) break;

          i = nextIdx;
          const mainText = nextTrim.replace(/^[-*+]\s+/, "");
          i++;

          // 收集属于当前项的缩进子项
          const subLines = [];
          while (i < lines.length) {
            const peek = findNextNonEmpty(lines, i);
            if (peek >= lines.length) break;
            const peekRaw = lines[peek];
            const peekTrim = peekRaw.trim();
            const peekIndent = peekRaw.match(/^(\s*)/)[1].length;
            if (peekIndent > baseIndent && (/^[-*+]\s+/.test(peekTrim) || /^\d+\.\s+/.test(peekTrim))) {
              subLines.push(peekRaw.slice(Math.min(peekIndent, baseIndent + 4)));
              i = peek + 1;
            } else {
              break;
            }
          }

          const subHtml = subLines.length ? renderMarkdown(subLines.join("\n")) : "";
          items.push(`<li>${parseInline(mainText)}${subHtml}</li>`);
        }
        html.push(`<ul>${items.join("")}</ul>`);
        continue;
      }

      // 有序列表（保留起始序号，支持 Obsidian 宽松空行）
      const olStartMatch = trimmed.match(/^(\d+)\.\s+/);
      if (olStartMatch) {
        const startNum = Number(olStartMatch[1]);
        const baseIndent = rawLine.match(/^(\s*)/)[1].length;
        const items = [];
        while (i < lines.length) {
          const nextIdx = findNextNonEmpty(lines, i);
          if (nextIdx >= lines.length) break;
          const nextRaw = lines[nextIdx];
          const nextTrim = nextRaw.trim();
          const nextIndent = nextRaw.match(/^(\s*)/)[1].length;
          if (!/^\d+\.\s+/.test(nextTrim) || nextIndent < baseIndent) break;

          i = nextIdx;
          const mainText = nextTrim.replace(/^\d+\.\s+/, "");
          i++;
          items.push(`<li>${parseInline(mainText)}</li>`);
        }
        const startAttr = startNum !== 1 ? ` start="${startNum}"` : "";
        html.push(`<ol${startAttr}>${items.join("")}</ol>`);
        continue;
      }

      // 普通段落
      const paraLines = [];
      while (
        i < lines.length &&
        lines[i].trim() &&
        !isBlockStarter(lines[i].trim()) &&
        !(
          lines[i].trim().startsWith("|") &&
          i + 1 < lines.length &&
          lines[i + 1].trim().startsWith("|") &&
          isTableSeparator(lines[i + 1])
        )
      ) {
        paraLines.push(lines[i].trim());
        i++;
      }
      if (paraLines.length) {
        html.push(`<p>${paraLines.map(parseInline).join("<br />")}</p>`);
      } else {
        i++;
      }
    }

    return html.join("\n");
  }

  /* ============================================================
     1-bit 四套调色板切换 + 顶部实时时钟
     ============================================================ */
  function applyPalette(idx, notify) {
    const safeIdx = ((idx % PALETTES.length) + PALETTES.length) % PALETTES.length;
    state.paletteIndex = safeIdx;
    const p = PALETTES[safeIdx];
    document.documentElement.setAttribute("data-palette", p.key);
    localStorage.setItem("pixel_os_palette", p.key);

    const labelEl = document.getElementById("palette-label");
    if (labelEl) labelEl.textContent = p.label;
    if (notify) {
      showToast(`配色已切换：${p.label}（${p.desc}）`);
    }
  }

  function initPaletteAndClock() {
    const saved = localStorage.getItem("pixel_os_palette");
    const foundIdx = PALETTES.findIndex((p) => p.key === saved);
    applyPalette(foundIdx >= 0 ? foundIdx : 0, false);

    const toggleBtn = document.getElementById("palette-toggle");
    if (toggleBtn) {
      toggleBtn.addEventListener("click", () => {
        applyPalette(state.paletteIndex + 1, true);
      });
    }

    const clockEl = document.getElementById("os-clock");
    if (clockEl) {
      const tick = () => {
        const now = new Date();
        const pad = (n) => String(n).padStart(2, "0");
        clockEl.textContent = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
      };
      tick();
      setInterval(tick, 1000);
    }
  }

  /* ============================================================
     内容渲染
     ============================================================ */
  function getSortedPosts() {
    return [...(DATA.posts || [])].sort((a, b) => {
      if (Boolean(a.pinned) !== Boolean(b.pinned)) return a.pinned ? -1 : 1;
      return String(b.date || "").localeCompare(String(a.date || ""));
    });
  }

  function createSocialButton(item, compact) {
    const iconSvg = PIXEL_ICONS[item.type] || PIXEL_ICONS.link;
    const isCopy = item.action === "copy";
    const cls = compact ? "os-btn compact" : "os-btn";
    const text = compact ? (item.name || item.label) : (item.label || item.name);

    if (isCopy) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = cls;
      btn.innerHTML = `<span style="width:14px;height:14px;flex-shrink:0;display:inline-flex;">${iconSvg}</span><span>${escapeHtml(text)}</span>`;
      btn.addEventListener("click", () => {
        copyText(item.value, `已复制 ${item.name}：${item.value}`);
      });
      return btn;
    }

    const a = document.createElement("a");
    a.className = cls;
    let rawHref = String(item.value || "").trim();
    if (item.type === "email" && /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(rawHref)) {
      rawHref = "mailto:" + rawHref;
    }
    a.href = sanitizeUrl(rawHref);
    if (/^https?:/i.test(a.href)) {
      a.target = "_blank";
      a.rel = "noopener noreferrer";
    }
    a.innerHTML = `<span style="width:14px;height:14px;flex-shrink:0;display:inline-flex;">${iconSvg}</span><span>${escapeHtml(text)}</span>`;
    return a;
  }

  function renderAvatar() {
    const p = DATA.profile || {};
    const avatarEl = document.getElementById("hero-avatar");
    const filterBtn = document.getElementById("avatar-filter-btn");
    if (!avatarEl) return;

    if (p.avatar && p.avatar.trim()) {
      avatarEl.innerHTML = `<img src="${escapeHtml(sanitizeUrl(p.avatar))}" alt="${escapeHtml(p.nickname || "头像")}" class="${state.avatarOneBit ? "one-bit-filter" : ""}" />`;
      if (filterBtn) {
        filterBtn.classList.remove("hidden");
        filterBtn.classList.toggle("active", state.avatarOneBit);
      }
    } else {
      avatarEl.innerHTML = PIXEL_ICONS.defaultAvatar;
      if (filterBtn) filterBtn.classList.add("hidden");
    }
  }

  function renderProfile() {
    const p = DATA.profile || {};
    document.title = p.siteTitle || "PIXEL_OS // 1-BIT TERMINAL";

    const navBrand = document.getElementById("nav-brand");
    if (navBrand) navBrand.textContent = (p.siteTitle || "PIXEL_OS").split("·")[0].split("//")[0].trim();

    const brandGlyph = document.getElementById("brand-glyph");
    if (brandGlyph) brandGlyph.innerHTML = PIXEL_ICONS.logo;

    document.querySelectorAll(".sec-icon[data-icon]").forEach((el) => {
      const key = el.getAttribute("data-icon");
      if (PIXEL_ICONS[key]) el.innerHTML = PIXEL_ICONS[key];
    });

    renderAvatar();

    const setText = (id, value) => {
      const el = document.getElementById(id);
      if (el) el.textContent = value || "";
    };

    const postCount = (DATA.posts || []).length;
    const projCount = (DATA.projects || []).length;

    setText("hero-level", p.level || "LV.1");
    setText("hero-status-text", p.status || "ONLINE");
    setText("hero-nickname", p.nickname || "像素旅人");
    setText("hero-handle", p.handle || "@yukikazemoeka");
    setText("hero-tagline", p.tagline || "");
    setText("hero-bio", p.bio || "");
    setText("stat-posts", String(postCount));
    setText("stat-projects", String(projCount));
    setText("stat-location", (p.location || "EARTH").split("·")[0].trim());
    setText("footer-name", p.nickname || "像素旅人");
    setText("footer-year", String(new Date().getFullYear()));
    setText("footer-doc-stat", `LOG: ${postCount} / ITEM: ${projCount}`);

    // 联系板块自定义文案（支持在 writer.html 中修改或留空隐藏）
    setText("contact-title", p.contactTitle !== undefined ? p.contactTitle : "03 // SIGNAL & CONTACT");
    const contactTagEl = document.getElementById("contact-tag");
    if (contactTagEl) {
      const tagVal = p.contactTag !== undefined ? p.contactTag : "OPEN CHANNEL";
      contactTagEl.textContent = tagVal;
      contactTagEl.classList.toggle("hidden", !tagVal.trim());
    }
    const contactDescEl = document.getElementById("contact-desc");
    if (contactDescEl) {
      const descVal = p.contactDesc !== undefined
        ? p.contactDesc
        : "欢迎来我的各个频段串门，或者点击下方邮箱直接复制联络地址，收到信号都会回复。";
      contactDescEl.textContent = descVal;
      contactDescEl.classList.toggle("hidden", !descVal.trim());
    }

    // 渲染 12 格 SYNC 像素能量条
    const hpWrap = document.getElementById("hp-segments");
    if (hpWrap) {
      const filled = Math.min(12, Math.max(4, postCount + projCount + 3));
      hpWrap.innerHTML = "";
      for (let i = 0; i < 12; i++) {
        const seg = document.createElement("span");
        seg.className = "hp-seg" + (i >= filled ? " empty" : "");
        hpWrap.appendChild(seg);
      }
    }

    const heroSocials = document.getElementById("hero-socials");
    const contactLinks = document.getElementById("contact-links");
    if (heroSocials) heroSocials.innerHTML = "";
    if (contactLinks) contactLinks.innerHTML = "";

    (DATA.socials || []).forEach((item) => {
      if (heroSocials) heroSocials.appendChild(createSocialButton(item, true));
      if (contactLinks) contactLinks.appendChild(createSocialButton(item, false));
    });
  }

  function renderCategories() {
    const bar = document.getElementById("category-bar");
    if (!bar) return;

    const categories = ["全部"];
    (DATA.posts || []).forEach((post) => {
      if (post.category && !categories.includes(post.category)) {
        categories.push(post.category);
      }
    });

    bar.innerHTML = "";
    categories.forEach((cat) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "tab-chip" + (state.category === cat ? " active" : "");
      btn.textContent = cat;
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", state.category === cat ? "true" : "false");
      btn.addEventListener("click", () => {
        state.category = cat;
        renderCategories();
        renderPostsList();
      });
      bar.appendChild(btn);
    });
  }

  function renderPostsList() {
    const container = document.getElementById("posts-list");
    if (!container) return;

    const kw = state.search.trim().toLowerCase();
    const filtered = getSortedPosts().filter((post) => {
      const matchCat = state.category === "全部" || post.category === state.category;
      if (!matchCat) return false;
      if (!kw) return true;
      const haystack = `${post.title || ""} ${post.summary || ""} ${post.category || ""} ${post.content || ""}`.toLowerCase();
      return haystack.includes(kw);
    });

    container.innerHTML = "";

    if (!filtered.length) {
      container.innerHTML = `<div class="empty-state">[NO MATCH] 没有检索到相关日志，试试切换分类或清空搜索词。</div>`;
      return;
    }

    filtered.forEach((post, idx) => {
      const card = document.createElement("a");
      card.className = "post-card";
      card.href = `#post/${encodeURIComponent(post.id)}`;

      const num = String(idx + 1).padStart(2, "0");
      const pinnedBadge = post.pinned ? `<span class="os-tag inverted">PIN</span>` : "";
      const catBadge = post.category ? `<span class="os-tag">${escapeHtml(post.category)}</span>` : "";

      card.innerHTML = `
        <div class="post-card-top">
          <div class="post-meta-left">
            <span>LOG_${num}</span>
            ${pinnedBadge}
            ${catBadge}
            <span>${escapeHtml(post.date || "")}</span>
          </div>
          <span class="post-open-hint">[OPEN →]</span>
        </div>
        <div class="post-card-main">
          <h3 class="post-card-title">${escapeHtml(post.title)}</h3>
          <p class="post-card-summary">${escapeHtml(post.summary || "")}</p>
        </div>
      `;

      container.appendChild(card);
    });
  }

  function renderProjects() {
    const grid = document.getElementById("projects-grid");
    if (!grid) return;

    const projects = DATA.projects || [];
    grid.innerHTML = "";

    if (!projects.length) {
      grid.innerHTML = `<div class="empty-state">[EMPTY INVENTORY] 打开 writer.html 添加你的作品卡片。</div>`;
      return;
    }

    projects.forEach((proj, idx) => {
      const card = document.createElement("div");
      card.className = "project-card";

      const slotId = `SLOT_0${idx + 1}`;
      const iconSvg = PIXEL_ICONS[proj.icon] || PIXEL_ICONS.sparkles;
      const tagsHtml = (proj.tags || [])
        .map((t) => `<span class="project-tag-item">#${escapeHtml(t)}</span>`)
        .join("");

      const safeLink = sanitizeUrl(proj.link || "#");
      const isExternal = /^https?:/i.test(safeLink);
      const targetAttr = isExternal ? ' target="_blank" rel="noopener noreferrer"' : "";

      card.innerHTML = `
        <div class="project-head">
          <span class="project-slot-id">${slotId}</span>
          ${proj.status ? `<span class="os-tag">${escapeHtml(proj.status)}</span>` : ""}
        </div>
        <div class="project-body">
          <div class="project-icon-row">
            <div class="project-icon-box">
              <div class="project-icon-inner">${iconSvg}</div>
            </div>
            <h3 class="project-title">${escapeHtml(proj.title)}</h3>
          </div>
          <p class="project-desc">${escapeHtml(proj.description || "")}</p>
          <div class="project-tags">${tagsHtml}</div>
          <a href="${escapeHtml(safeLink)}"${targetAttr} class="os-btn project-action">
            ${escapeHtml(proj.linkText || "INSPECT")} →
          </a>
        </div>
      `;

      grid.appendChild(card);
    });
  }

  /* ============================================================
     文章阅读器 & 窗口路由控制
     ============================================================ */
  function updateFontModeUI() {
    const bodyEl = document.getElementById("article-body");
    const btn = document.getElementById("font-mode-toggle");
    if (!bodyEl || !btn) return;
    if (state.comfortFont) {
      bodyEl.classList.add("comfort-font");
      btn.textContent = "FONT: SANS";
    } else {
      bodyEl.classList.remove("comfort-font");
      btn.textContent = "FONT: PIXEL";
    }
  }

  function updateWindowMeta(title, path) {
    const t = document.getElementById("window-title-text");
    const p = document.getElementById("path-value");
    if (t) t.textContent = title;
    if (p) p.textContent = path;
  }

  function showArticle(postId) {
    const sorted = getSortedPosts();
    const index = sorted.findIndex((p) => p.id === postId);
    if (index === -1) {
      showHome();
      showToast("未找到该日志，已返回主页");
      return;
    }

    const post = sorted[index];
    document.getElementById("home-view").classList.add("hidden");
    document.getElementById("article-view").classList.remove("hidden");

    document.getElementById("article-category").textContent = post.category || "LOG";
    document.getElementById("article-date").textContent = post.date || "";
    document.getElementById("article-reading-time").textContent = estimateReadingTime(post.content);
    document.getElementById("article-title").textContent = post.title || "";
    document.getElementById("article-summary").textContent = post.summary || "";
    const bodyEl = document.getElementById("article-body");
    bodyEl.innerHTML = renderMarkdown(post.content || "");
    renderPendingMath(bodyEl);

    updateFontModeUI();
    updateWindowMeta("LOG_VIEWER.EXE", `C:\\LOGS\\${String(post.id || "POST").toUpperCase()}.MD`);

    const pager = document.getElementById("article-pager");
    pager.innerHTML = "";

    const prevPost = sorted[index - 1];
    const nextPost = sorted[index + 1];

    if (prevPost) {
      const prevEl = document.createElement("a");
      prevEl.className = "os-btn pager-btn";
      prevEl.href = `#post/${encodeURIComponent(prevPost.id)}`;
      prevEl.innerHTML = `<span class="pager-label">← PREV LOG</span><span class="pager-title">${escapeHtml(prevPost.title)}</span>`;
      pager.appendChild(prevEl);
    } else {
      pager.appendChild(document.createElement("div"));
    }

    if (nextPost) {
      const nextEl = document.createElement("a");
      nextEl.className = "os-btn pager-btn next";
      nextEl.href = `#post/${encodeURIComponent(nextPost.id)}`;
      nextEl.innerHTML = `<span class="pager-label">NEXT LOG →</span><span class="pager-title">${escapeHtml(nextPost.title)}</span>`;
      pager.appendChild(nextEl);
    }

    setActiveNav("posts");
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function showHome(scrollTargetId) {
    document.getElementById("article-view").classList.add("hidden");
    document.getElementById("home-view").classList.remove("hidden");

    if (scrollTargetId) {
      const target = document.getElementById(scrollTargetId);
      if (target) {
        setTimeout(() => {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 30);
      }
    }
  }

  function setActiveNav(key) {
    document.querySelectorAll(".menu-item[data-nav]").forEach((el) => {
      el.classList.toggle("active", el.getAttribute("data-nav") === key);
    });
  }

  function handleRoute() {
    const hash = decodeURIComponent(window.location.hash || "#home");

    if (hash.startsWith("#post/")) {
      showArticle(hash.slice("#post/".length));
      return;
    }

    const sectionMap = {
      "#home": { nav: "home", section: null, title: "TERMINAL // HOME", path: "C:\\PIXEL_OS\\HOME\\" },
      "#posts": { nav: "posts", section: "section-posts", title: "TERMINAL // LOGS", path: "C:\\PIXEL_OS\\LOGS\\" },
      "#projects": { nav: "projects", section: "section-projects", title: "TERMINAL // INVENTORY", path: "C:\\PIXEL_OS\\ITEMS\\" },
      "#contact": { nav: "contact", section: "section-contact", title: "TERMINAL // SIGNAL", path: "C:\\PIXEL_OS\\SIGNAL\\" }
    };

    const matched = sectionMap[hash] || sectionMap["#home"];
    setActiveNav(matched.nav);
    updateWindowMeta(matched.title, matched.path);
    showHome(matched.section);
    if (hash === "#home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  /* ============================================================
     事件绑定
     ============================================================ */
  function initEvents() {
    const searchInput = document.getElementById("post-search");
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        state.search = e.target.value || "";
        if (window.location.hash.startsWith("#post/")) {
          window.location.hash = "#posts";
        }
        renderPostsList();
      });
    }

    const quickSearchBtn = document.getElementById("quick-search-btn");
    if (quickSearchBtn && searchInput) {
      quickSearchBtn.addEventListener("click", () => {
        if (window.location.hash.startsWith("#post/")) {
          window.location.hash = "#posts";
        }
        searchInput.focus();
        searchInput.scrollIntoView({ behavior: "smooth", block: "center" });
      });
    }

    const avatarFilterBtn = document.getElementById("avatar-filter-btn");
    if (avatarFilterBtn) {
      avatarFilterBtn.addEventListener("click", () => {
        state.avatarOneBit = !state.avatarOneBit;
        localStorage.setItem("pixel_os_avatar_1bit", state.avatarOneBit ? "1" : "0");
        renderAvatar();
        showToast(state.avatarOneBit ? "已开启 1-bit 单色头像滤镜" : "已恢复原色头像");
      });
    }

    const backBtn = document.getElementById("back-to-home");
    if (backBtn) {
      backBtn.addEventListener("click", () => {
        window.location.hash = "#posts";
      });
    }

    const fontToggle = document.getElementById("font-mode-toggle");
    if (fontToggle) {
      fontToggle.addEventListener("click", () => {
        state.comfortFont = !state.comfortFont;
        localStorage.setItem("pixel_os_comfort_font", state.comfortFont ? "1" : "0");
        updateFontModeUI();
      });
    }

    const shareBtn = document.getElementById("share-post-btn");
    if (shareBtn) {
      shareBtn.addEventListener("click", () => {
        copyText(window.location.href, "文章链接已复制！");
      });
    }

    window.addEventListener("hashchange", handleRoute);
  }

  function init() {
    initPaletteAndClock();
    renderProfile();
    renderCategories();
    renderPostsList();
    renderProjects();
    initEvents();
    handleRoute();
  }

  document.addEventListener("DOMContentLoaded", init);
  window.addEventListener("load", () => renderPendingMath(document));
})();
