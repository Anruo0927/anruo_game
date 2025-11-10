<template>
  <div id="contextMenu" class="custom-context-menu">
    <ul>
      <li
        v-for="(item, index) in menuData"
        :key="index"
        @click="handleDrawer(item)"
      >
        <a><i :class="`iconfont icon-${item.icon}`"></i> {{ item.label }}</a>
      </li>
    </ul>
  </div>
</template>

<script>
export default {
  props: {
    drawerStatus: {
      type: Boolean,
      default: () => false,
    },
  },
  data() {
    return {
      menuData: [
        {
          label: this.$t('config.rightMenu.title1'),
          icon: "skin",
          value: "skin",
        },
        {
          label: this.$store.getters.useConfig.isInside ? this.$t('config.rightMenu.title3') : this.$t('config.rightMenu.title2'),
          icon: this.$store.getters.useConfig.isInside?"lock":"smile-fill",
          value: this.$store.getters.useConfig.isInside ? "system" : "gomoku",
        }
      ],
    };
  },
  mounted() {
    document.addEventListener("contextmenu", this.showContextMenu);
  },
  beforeDestroy() {
    document.removeEventListener("contextmenu", this.showContextMenu);
  },
  methods: {
    // 打开配置弹窗
    handleDrawer(item) {
      switch (item.value) {
        case "skin":
          this.$emit("handelDrawer");
          break;
        case "gomoku":
          this.$router.push("/gomoku");
          break;
        case "system":
          this.$router.push("/system");
        case "customization":
          this.$router.push("/customization");
      }
    },
    showContextMenu(event) {
      if (this.drawerStatus) {
        return;
      }
      event.preventDefault(); // 阻止默认右键菜单的弹出

      // 获取浏览器窗口的宽度和高度
      const windowWidth = window.innerWidth;
      const windowHeight = window.innerHeight;

      // 获取右键菜单元素和菜单的宽度和高度
      const contextMenu = document.getElementById("contextMenu");
      // const menuWidth = contextMenu.offsetWidth;
      // const menuHeight = contextMenu.offsetHeight;

      const menuWidth = 120;
      const menuHeight = this.menuData.length * 50;

      // 计算菜单应该显示的位置
      let leftPosition = event.clientX;
      let topPosition = event.clientY;

      // console.log("距离右侧:" + (windowWidth - leftPosition));
      // console.log("距离底侧:" + (windowHeight - topPosition));

      // console.log("菜单宽度:" + menuWidth);
      // console.log("菜单高度:" + menuHeight);

      // // 如果菜单右侧超出浏览器窗口右侧，将菜单显示在鼠标左侧
      if (windowWidth - leftPosition < menuWidth) {
        leftPosition = event.clientX - menuWidth;
      }

      // // 如果菜单底部超出浏览器窗口底部，将菜单显示在鼠标顶部
      if (windowHeight - topPosition < menuHeight) {
        topPosition = event.clientY - menuHeight;
      }

      // 设置菜单的位置
      contextMenu.style.left = leftPosition + "px";
      contextMenu.style.top = topPosition + "px";

      // 显示自定义菜单
      contextMenu.style.display = "block";

      // 添加动画效果
      contextMenu.style.animation = "fadeIn 0.3s forwards";

      // 隐藏菜单的方法一：点击页面其他地方隐藏菜单
      document.addEventListener("click", this.hideContextMenu);
    },
    hideContextMenu() {
      // 获取右键菜单元素
      const contextMenu = document.getElementById("contextMenu");

      // 添加淡出动画效果
      contextMenu.style.animation = "fadeOut 0.3s forwards";

      // 延迟隐藏菜单，以等待动画完成
      setTimeout(() => {
        contextMenu.style.display = "none";
        contextMenu.style.animation = ""; // 清除动画
        document.removeEventListener("click", this.hideContextMenu);
      }, 300);
    },
  },
};
</script>
