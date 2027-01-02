/* 관리자 화면(/admin) 오른쪽 미리보기를 실제 공지 페이지와 비슷하게 보여 줍니다 */
import { marked } from "marked";

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
marked.use({ gfm: true, breaks: true, renderer: { html: ({ text }) => esc(text) } });

const CMS = window.CMS;
if (CMS && window.createClass && window.h) {
  const h = window.h;
  const Preview = window.createClass({
    render() {
      const e = this.props.entry;
      const get = (k) => e.getIn(["data", k]) || "";
      const img = get("image");
      const src = img ? this.props.getAsset(img)?.toString() : "";
      return h(
        "div",
        { className: "np" },
        h("p", { className: "np-k" }, "공지사항"),
        h("h1", {}, get("title") || "제목을 입력하세요"),
        h("p", { className: "np-d" }, String(get("date")).replaceAll("-", ".")),
        h("hr", {}),
        src ? h("img", { src, className: "np-img", alt: "" }) : null,
        h("div", { className: "np-body", dangerouslySetInnerHTML: { __html: marked.parse(String(get("body"))) } }),
        get("link") ? h("p", {}, h("span", { className: "np-btn" }, (get("cta") || "자세히 보기") + " →")) : null
      );
    },
  });
  CMS.registerPreviewTemplate("notices", Preview);
  CMS.registerPreviewStyle("/admin/preview.css");
}
