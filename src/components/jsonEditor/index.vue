<template>
  <div>
    <div>
      <div
        style="
          height: 30px;
          width: 100%;
          background: #2d2d2d;
          border-radius: 10px 10px 0 0;
          display: flex;
          justify-content: space-between;
        "
      >
        <div
          style="
            color: #eaeaea;
            margin-left: 20px;
            line-height: 30px;
            font-size: 12px;
          "
        >
          {{ title }}
        </div>

        <div
          style="
            cursor: pointer;
            color: #eaeaea;
            margin-right: 20px;
            line-height: 30px;
            font-size: 12px;
          " @click="copyText"
        >
          <i class="el-icon-document-copy" style="margin-right: 8px"></i>
          <span>Copy code</span>
        </div>
      </div>
      <vue-json-pretty
        class="my-editor"
        selectableType="enum"
        :highlightMouseoverNode="true"
        :showSelectController="true"
        path="res"
        v-model="code"
      />
    </div>
  </div>
</template>

<script>
import VueJsonPretty from "vue-json-pretty";
import "vue-json-pretty/lib/styles.css";
import Clipboard from "clipboard";
export default {
  components: {
    VueJsonPretty,
  },
  props: {
    data: {
      type: String | Number | Array | Object,
      default: () => {},
    },
    title: {
      type: String,
      default: "标题",
    },
  },
  watch: {
    data: {
      handler(value) {
        this.code = value;
      },
      immediate: true,
      deep: true,
    },
  },
  data() {
    return {
      code: {},
    };
  },
  methods: {
    copyText() {
      const clipboard = new Clipboard(".copy-button", {
        text: () => JSON.stringify(this.code),
      });

      clipboard.on("success", () => {
        this.$message.success("已复制到剪贴板");
        clipboard.destroy();
      });

      clipboard.on("error", () => {
        this.$message.error("复制失败");
        clipboard.destroy();
      });

      clipboard.onClick(event);
    },
  },
};
</script>

<style scoped>
.my-editor {
  /* 背景颜色 */
  background: #000000;
  /* 字体颜色 */
  color: #63e1fd;

  font-family: Fira code, Fira Mono, Consolas, Menlo, Courier, monospace;
  /* 字体大小 */
  font-size: 16px;
  /* 行间距 */
  line-height: 1.5;
  /* 内边距 */
  padding: 5px;
  /* 字体是否加粗 */
  font-weight: 500;
  border-radius: 0 0 10px 10px;
  max-width: 100%;
  padding: 0px;
}

/* 鼠标选中时样式 */
.my-editor /deep/ .prism-editor__textarea::selection {
  background-color: #000 !important;
  color: #cce2ff !important;
  user-select: none;
}

/* 鼠标点击触发时样式 */
.my-editor /deep/ .prism-editor__textarea:focus {
  border: 0px solid #007bff;
  outline: none;
}

/* 代码块跟行号的距离 */
.my-editor /deep/ .prism-editor__line-numbers {
  padding-right: 10px;
}
</style>
