<template>
  <div id="app" class="container">
    <div class="canvas-container">
      <canvas
        id="gameCanvas"
        @wheel="handleWheel"
        @mousedown="startPan"
        @mousemove="doPan"
        @mouseup="endPan"
        @mouseleave="endPan"
        @dblclick="dblclickPan"
      ></canvas>
    </div>
    <div class="controls" v-if="canvas">
      <div>
        <i @click="zoomLines" class="el-icon-scissors" />
      </div>
      <div>
        <i @click="zoomIn" class="el-icon-circle-plus-outline" />
      </div>
      <div>
        <i @click="zoomOut" class="el-icon-remove-outline" />
      </div>
      <div>
        <i @click="resetZoom" class="el-icon-refresh-right" />
      </div>
      <div>
        <i @click="fullScreen" class="el-icon-full-screen" />
      </div>
    </div>
    <div class="info">
      <span class="zoom-level">缩放: {{ (scale * 100).toFixed(0) }}%</span>
      <span class="resolution-info">分辨率: {{ currentResolution.name }}</span>
    </div>
    <!-- 左侧滑动弹窗组件 -->
    <div class="slide-popup">
      <!-- 悬浮按钮 -->
      <div
        class="slide-button"
        :class="{ 'button-moved': isOpen }"
        @click.stop="togglePopup"
      >
        <transition name="icon-slide" mode="out-in">
          <span v-if="!isOpen" key="open" class="icon"
            ><i class="el-icon-arrow-right"
          /></span>
          <span v-else key="close" class="icon"
            ><i class="el-icon-arrow-left"
          /></span>
        </transition>
      </div>

      <!-- 滑动弹窗 -->
      <transition name="slide">
        <div class="slide-content" v-if="isOpen" v-click-outside="closePopup">
          <div class="slide-header">
            <h3>导航菜单</h3>
          </div>
          <div class="slide-body">
            <div class="menu-show">
              <div class="menu-show-false" @click="handleAllShow(false)">
                全部隐藏
              </div>
              <div class="menu-show-true" @click="handleAllShow(true)">
                全部显示
              </div>
            </div>
            <div v-for="item in markers" :key="item.value">
              <div class="menu-item" @click="handleClickTitle(item)">
                <img
                  :class="item.value === 'mlzy' ? 'mlzy' : null"
                  :src="require(`@/assets/images/rocom/logo/${item.value}.png`)"
                  alt=""
                />
                <span
                  :class="item.status ? '' : 'menu-item-columns-span-none'"
                  >{{ item.label }}</span
                >
                <div class="title-tooltip" v-if="item.remark">
                  <el-tooltip>
                    <template #content>
                      <div class="tooltip-list">
                        <p class="title1">{{item.remark}}</p>
                        <p class="title2">{{item.remark2}}</p>
                        <div v-for="itemUrl in item.urlInfo" :key="itemUrl">
                          <span @click="handleUrl(itemUrl)">{{itemUrl.name}}（点击跳转）</span>
                        </div>
                      </div>
                    </template>
                    <i class="el-icon-info" />
                  </el-tooltip>
                </div>
              </div>
              <div class="menu-item-content">
                <div
                  class="menu-item-columns"
                  v-for="items in item.children"
                  :key="items.value"
                  @click="columnsHandle(item, items)"
                >
                  <img
                    :class="item.value === 'mlzy' ? 'mlzy' : null"
                    :src="
                      require(`@/assets/images/rocom/logo/content/${items.value}.png`)
                    "
                    alt=""
                  />
                  <span
                    :class="items.status ? '' : 'menu-item-columns-span-none'"
                  >
                    <span>{{ items.label }}</span>
                    <span style="float: right">{{
                      items.children.length
                    }}</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </transition>
    </div>
  </div>
</template>

<script>
import screenfull from "screenfull";
import markers from "./index.json";
export default {
  data() {
    return {
      canvas: null,
      ctx: null,
      // 分辨率配置
      resolutions: [
        {
          name: "4×4 (低)",
          gridCols: 4,
          gridRows: 4,
          minScale: 1.0, // 100%
          maxScale: 3.5, // 250%
          path: "first", // 图片路径后缀
          tileSize: 100, // 基础图块大小
        },
        {
          name: "8×8 (中)",
          gridCols: 8,
          gridRows: 8,
          minScale: 3.5, // 250%
          maxScale: 5.0, // 500%
          path: "second", // 图片路径后缀
          tileSize: 50, // 基础图块大小
        },
        {
          name: "16×16 (高)",
          gridCols: 16,
          gridRows: 16,
          minScale: 5.0, // 250%
          maxScale: 10.0, // 500%
          path: "thirdly", // 图片路径后缀
          tileSize: 25, // 基础图块大小
        },
        {
          name: "32×32 (臻享)",
          gridCols: 32,
          gridRows: 32,
          minScale: 10.0, // 250%
          maxScale: 20.0, // 500%
          path: "fourthly", // 图片路径后缀
          tileSize: 12.5, // 基础图块大小
        },
      ],
      currentResolution: {
        name: null,
        tileSize: null,
        gridCols: null,
        gridRows: null,
      },
      // 缩放和平移相关
      scale: 3,
      minScale: 2.0,
      maxScale: 20.0,
      scaleStep: 0.5, // 步进倍率
      panning: false,
      panStartX: 0,
      panStartY: 0,
      offsetX: 0,
      offsetY: 0,
      lastOffsetX: 0,
      lastOffsetY: 0,
      // 图片缓存
      imageCaches: {},
      // 抗锯齿设置
      imageSmoothingEnabled: true,
      imageSmoothingQuality: "high",
      // 鼠标位置跟踪
      lastMouseX: 0,
      lastMouseY: 0,
      isOpen: false,
      markers,
      flatMarkers: [], // 扁平化后的标点数据
      markerImages: {}, // 图片缓存
      lineStatus: false, // 是否绘制线
    };
  },
  //   自定义指令（弹窗）
  directives: {
    "click-outside": {
      bind: function (el, binding, vnode) {
        el.clickOutsideEvent = function (event) {
          if (
            !(
              el.contains(event.target) || event.target.closest(".slide-button")
            )
          ) {
            vnode.context[binding.expression](event);
          }
        };
        setTimeout(() => {
          document.addEventListener("click", el.clickOutsideEvent);
        }, 0);
      },
      unbind: function (el) {
        document.removeEventListener("click", el.clickOutsideEvent);
      },
    },
  },
  mounted() {
    this.initCanvas();

    // 拍扁json结构获取图片名称
    this.flatMarkers = this.flattenMarkers(this.markers);
    this.loadMarkerImages();

    // 设置初始分辨率
    this.currentResolution = this.resolutions[0];
    this.loadAndDrawTiles();
    window.addEventListener("resize", this.handleResize);
  },
  beforeDestroy() {
    window.removeEventListener("resize", this.handleResize);
    document.removeEventListener("click", this.clickOutsideEvent);
  },
  computed: {
    scaledTileSize() {
      return this.currentResolution.tileSize * this.scale;
    },
    totalImages() {
      return this.currentResolution.gridCols * this.currentResolution.gridRows;
    },
  },
  methods: {
    togglePopup() {
      this.isOpen = !this.isOpen;
    },
    // 点击空白处是否关闭
    closePopup() {
      // this.isOpen = false;
    },
    initCanvas() {
      this.canvas = document.getElementById("gameCanvas");
      this.ctx = this.canvas.getContext("2d");

      // 设置Canvas抗锯齿属性
      this.ctx.imageSmoothingEnabled = this.imageSmoothingEnabled;
      this.ctx.imageSmoothingQuality = this.imageSmoothingQuality;

      this.resizeCanvas();
    },

    resizeCanvas() {
      // 获取窗口尺寸
      const windowWidth = window.innerWidth;
      const windowHeight = window.innerHeight;

      // 设置画布尺寸为全屏
      this.canvas.width = windowWidth;
      this.canvas.height = windowHeight;

      // 重新应用抗锯齿设置
      this.ctx.imageSmoothingEnabled = this.imageSmoothingEnabled;
      this.ctx.imageSmoothingQuality = this.imageSmoothingQuality;

      // 重新绘制地图
      this.drawMap();
    },

    handleResize() {
      this.resizeCanvas();
    },

    // 根据当前缩放级别更新分辨率
    updateResolution() {
      // 找到适合当前缩放级别的分辨率
      for (let resolution of this.resolutions) {
        if (
          this.scale >= resolution.minScale &&
          this.scale < resolution.maxScale
        ) {
          if (this.currentResolution !== resolution) {
            this.currentResolution = resolution;
            console.log(`切换到分辨率: ${resolution.name}`);
          }
          return;
        }
      }

      // 如果没找到匹配的分辨率，使用最后一个
      if (
        this.currentResolution !== this.resolutions[this.resolutions.length - 1]
      ) {
        this.currentResolution = this.resolutions[this.resolutions.length - 1];
        console.log(`切换到分辨率: ${this.currentResolution.name}`);
      }
    },

    async loadAndDrawTiles() {
      // 先绘制网格背景
      this.drawMap();

      // 预加载所有分辨率的图片
      await this.preloadAllResolutions();

      // 绘制地图
      this.drawMap();
    },

    // 预加载所有分辨率的图片
    preloadAllResolutions() {
      const promises = [];

      for (let resolution of this.resolutions) {
        promises.push(this.preloadResolutionImages(resolution));
      }

      return Promise.all(promises);
    },

    // 预加载特定分辨率的图片
    preloadResolutionImages(resolution) {
      return new Promise((resolve) => {
        const cacheKey = `${resolution.gridCols}x${resolution.gridRows}`;
        if (!this.imageCaches[cacheKey]) {
          this.imageCaches[cacheKey] = {};
        }

        let loadedCount = 0;
        const totalImages = resolution.gridCols * resolution.gridRows;

        for (let row = 1; row <= resolution.gridRows; row++) {
          for (let col = 1; col <= resolution.gridCols; col++) {
            // 创建图片对象
            const img = new Image();

            // 图片加载完成后的回调
            img.onload = () => {
              loadedCount++;
              if (loadedCount === totalImages) {
                resolve();
              }
            };

            img.onerror = () => {
              console.warn(
                `图片加载失败: ${resolution.path}/${row}_${col}.png`
              );
              loadedCount++;
              // 即使有图片加载失败，也继续
              if (loadedCount === totalImages) {
                resolve();
              }
            };

            // 设置图片源
            try {
              img.src = require(`@/assets/images/rocom/clxy/${resolution.path}/${row}_${col}.png`);
            } catch (error) {
              console.warn(`图片不存在: ${resolution.path}/${row}_${col}.png`);
              // 使用占位图
              img.src = this.generatePlaceholderImage(row, col, resolution);
            }

            // 存储图片对象
            this.imageCaches[cacheKey][`${row}_${col}`] = img;
          }
        }

        // 如果没有图片需要加载，立即解析
        if (totalImages === 0) {
          resolve();
        }
      });
    },

    // 生成占位图片
    generatePlaceholderImage(row, col, resolution) {
      const canvas = document.createElement("canvas");
      canvas.width = 100;
      canvas.height = 100;
      const ctx = canvas.getContext("2d");

      // 背景色
      const colors = ["#4CAF50", "#2196F3", "#795548", "#9E9E9E"];
      const color = colors[(row + col) % colors.length];
      ctx.fillStyle = color;
      ctx.fillRect(0, 0, 100, 100);

      // 文字
      ctx.fillStyle = "white";
      ctx.font = "14px Arial";
      ctx.textAlign = "center";
      ctx.fillText(`${row}_${col}`, 50, 50);
      ctx.fillText(resolution.name, 50, 70);

      return canvas.toDataURL();
    },

    drawMap() {
      if (!this.ctx || !this.currentResolution) return;

      // 清空画布
      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

      // 计算地图总尺寸
      const totalWidth = this.currentResolution.gridCols * this.scaledTileSize;
      const totalHeight = this.currentResolution.gridRows * this.scaledTileSize;

      // 计算居中偏移量
      const baseOffsetX = (this.canvas.width - totalWidth) / 2;
      const baseOffsetY = (this.canvas.height - totalHeight) / 2;

      // 应用平移偏移
      const offsetX = baseOffsetX + this.offsetX;
      const offsetY = baseOffsetY + this.offsetY;

      // 绘制网格背景
      this.ctx.fillStyle = "#1e3a5f";
      this.ctx.fillRect(offsetX, offsetY, totalWidth, totalHeight);

      // 绘制当前分辨率的图片
      this.drawResolutionTiles(offsetX, offsetY);

      if (this.lineStatus) {
        // 绘制网格线
        this.drawGridLines(offsetX, offsetY);
      }

      // 绘制标点
      this.drawMarkers(offsetX, offsetY);
    },

    // 绘制网格线
    drawGridLines(offsetX, offsetY) {
      // 使用更细的线条和更深的颜色减少视觉干扰
      this.ctx.strokeStyle = "rgba(255, 255, 255, 1)";
      this.ctx.lineWidth = 1;

      // 绘制垂直线
      for (let col = 0; col <= this.currentResolution.gridCols; col++) {
        this.ctx.beginPath();
        this.ctx.moveTo(offsetX + col * this.scaledTileSize, offsetY);
        this.ctx.lineTo(
          offsetX + col * this.scaledTileSize,
          offsetY + this.currentResolution.gridRows * this.scaledTileSize
        );
        this.ctx.stroke();
      }

      // 绘制水平线
      for (let row = 0; row <= this.currentResolution.gridRows; row++) {
        this.ctx.beginPath();
        this.ctx.moveTo(offsetX, offsetY + row * this.scaledTileSize);
        this.ctx.lineTo(
          offsetX + this.currentResolution.gridCols * this.scaledTileSize,
          offsetY + row * this.scaledTileSize
        );
        this.ctx.stroke();
      }
    },

    // 绘制特定分辨率的图块
    drawResolutionTiles(offsetX, offsetY) {
      const cacheKey = `${this.currentResolution.gridCols}x${this.currentResolution.gridRows}`;
      const imageCache = this.imageCaches[cacheKey];

      if (!imageCache) return;

      // 先绘制所有图片的扩展版本（用于消除缝隙）
      this.ctx.save();
      this.ctx.globalCompositeOperation = "source-over";

      for (let row = 1; row <= this.currentResolution.gridRows; row++) {
        for (let col = 1; col <= this.currentResolution.gridCols; col++) {
          const img = imageCache[`${row}_${col}`];
          if (img && img.complete) {
            // 轻微扩展绘制区域以消除缝隙
            const expand = 0.5;
            const x = offsetX + (col - 1) * this.scaledTileSize - expand;
            const y = offsetY + (row - 1) * this.scaledTileSize - expand;
            const width = this.scaledTileSize + expand * 2;
            const height = this.scaledTileSize + expand * 2;

            this.ctx.drawImage(img, x, y, width, height);
          }
        }
      }

      this.ctx.restore();
    },

    // 处理鼠标滚轮缩放
    handleWheel(event) {
      event.preventDefault();

      // 保存当前鼠标位置
      const rect = this.canvas.getBoundingClientRect();
      this.lastMouseX = event.clientX - rect.left;
      this.lastMouseY = event.clientY - rect.top;

      // 确定缩放方向
      const delta = event.deltaY > 0 ? -this.scaleStep : this.scaleStep;

      // 计算新的缩放比例
      const newScale = Math.max(
        this.minScale,
        Math.min(this.maxScale, this.scale + delta)
      );

      // 如果缩放比例没有变化，直接返回
      if (newScale === this.scale) return;

      // 记录旧分辨率
      const oldResolution = this.currentResolution;

      // 更新缩放比例
      this.scale = newScale;

      // 检查是否需要切换分辨率
      this.updateResolution();

      // 重新应用抗锯齿设置
      this.ctx.imageSmoothingEnabled = this.imageSmoothingEnabled;
      this.ctx.imageSmoothingQuality = this.imageSmoothingQuality;

      // 如果分辨率发生变化，需要重新计算偏移量以保持视觉连续性
      if (oldResolution !== this.currentResolution) {
        // 计算分辨率切换后的偏移量，保持鼠标指向的地图位置不变
        this.calculateContinuityOffset(oldResolution);
      } else {
        // 计算缩放后的偏移量，使鼠标位置保持在地图上的同一位置
        this.calculateZoomOffset();
      }

      // 重新绘制地图
      this.drawMap();
    },

    // 计算分辨率切换后的连续偏移量
    calculateContinuityOffset(oldResolution) {
      // 计算旧分辨率下的鼠标指向的地图位置（归一化坐标）
      const oldTotalWidth =
        oldResolution.gridCols * oldResolution.tileSize * this.scale;
      const oldTotalHeight =
        oldResolution.gridRows * oldResolution.tileSize * this.scale;
      const oldBaseOffsetX = (this.canvas.width - oldTotalWidth) / 2;
      const oldBaseOffsetY = (this.canvas.height - oldTotalHeight) / 2;

      // 鼠标指向的地图位置（归一化坐标，0-1范围）
      const normalizedX =
        (this.lastMouseX - oldBaseOffsetX - this.offsetX) / oldTotalWidth;
      const normalizedY =
        (this.lastMouseY - oldBaseOffsetY - this.offsetY) / oldTotalHeight;

      // 计算新分辨率下的地图总尺寸
      const newTotalWidth =
        this.currentResolution.gridCols * this.scaledTileSize;
      const newTotalHeight =
        this.currentResolution.gridRows * this.scaledTileSize;
      const newBaseOffsetX = (this.canvas.width - newTotalWidth) / 2;
      const newBaseOffsetY = (this.canvas.height - newTotalHeight) / 2;

      // 计算新分辨率下对应的位置
      const targetX = normalizedX * newTotalWidth;
      const targetY = normalizedY * newTotalHeight;

      // 计算新的偏移量，使鼠标指向的位置保持不变
      this.offsetX = this.lastMouseX - newBaseOffsetX - targetX;
      this.offsetY = this.lastMouseY - newBaseOffsetY - targetY;
    },

    // 计算缩放后的偏移量
    calculateZoomOffset() {
      // 计算鼠标在地图上的位置
      const totalWidth = this.currentResolution.gridCols * this.scaledTileSize;
      const totalHeight = this.currentResolution.gridRows * this.scaledTileSize;
      const baseOffsetX = (this.canvas.width - totalWidth) / 2;
      const baseOffsetY = (this.canvas.height - totalHeight) / 2;

      const mapX = (this.lastMouseX - baseOffsetX - this.offsetX) / this.scale;
      const mapY = (this.lastMouseY - baseOffsetY - this.offsetY) / this.scale;

      // 计算缩放后的偏移量，使鼠标位置保持在地图上的同一位置
      this.offsetX = this.lastMouseX - baseOffsetX - mapX * this.scale;
      this.offsetY = this.lastMouseY - baseOffsetY - mapY * this.scale;
    },

    // 放大
    zoomIn() {
      if (this.scale < this.maxScale) {
        // 使用屏幕中心作为参考点
        this.lastMouseX = this.canvas.width / 2;
        this.lastMouseY = this.canvas.height / 2;

        // 记录旧分辨率
        const oldResolution = this.currentResolution;

        this.scale = Math.min(this.maxScale, this.scale + this.scaleStep);

        // 检查是否需要切换分辨率
        this.updateResolution();

        // 重新应用抗锯齿设置
        this.ctx.imageSmoothingEnabled = this.imageSmoothingEnabled;
        this.ctx.imageSmoothingQuality = this.imageSmoothingQuality;

        // 如果分辨率发生变化，需要重新计算偏移量
        if (oldResolution !== this.currentResolution) {
          this.calculateContinuityOffset(oldResolution);
        } else {
          this.calculateZoomOffset();
        }

        this.drawMap();
      }
    },

    // 缩小
    zoomOut() {
      if (this.scale > this.minScale) {
        // 使用屏幕中心作为参考点
        this.lastMouseX = this.canvas.width / 2;
        this.lastMouseY = this.canvas.height / 2;

        // 记录旧分辨率
        const oldResolution = this.currentResolution;

        this.scale = Math.max(this.minScale, this.scale - this.scaleStep);

        // 检查是否需要切换分辨率
        this.updateResolution();

        // 重新应用抗锯齿设置
        this.ctx.imageSmoothingEnabled = this.imageSmoothingEnabled;
        this.ctx.imageSmoothingQuality = this.imageSmoothingQuality;

        // 如果分辨率发生变化，需要重新计算偏移量
        if (oldResolution !== this.currentResolution) {
          this.calculateContinuityOffset(oldResolution);
        } else {
          this.calculateZoomOffset();
        }

        this.drawMap();
      }
    },

    // 重置缩放和平移
    resetZoom() {
      this.scale = 3;
      this.offsetX = 0;
      this.offsetY = 0;
      this.updateResolution();
      // 重新应用抗锯齿设置
      this.ctx.imageSmoothingEnabled = this.imageSmoothingEnabled;
      this.ctx.imageSmoothingQuality = this.imageSmoothingQuality;
      this.drawMap();
    },

    // 开始平移
    startPan(event) {
      this.panning = true;
      this.panStartX = event.clientX;
      this.panStartY = event.clientY;
      this.lastOffsetX = this.offsetX;
      this.lastOffsetY = this.offsetY;
      this.canvas.style.cursor = "grabbing";
    },

    // 执行平移
    doPan(event) {
      if (!this.panning) return;

      const dx = event.clientX - this.panStartX;
      const dy = event.clientY - this.panStartY;

      this.offsetX = this.lastOffsetX + dx;
      this.offsetY = this.lastOffsetY + dy;

      this.drawMap();
    },

    // 结束平移
    endPan() {
      this.panning = false;
      this.canvas.style.cursor = "grab";
    },

    dblclickPan(event) {
      // console.log(event.clientX,event.clientY)
      const rect = this.canvas.getBoundingClientRect();
      const clickX = event.clientX - rect.left;
      const clickY = event.clientY - rect.top;

      const totalWidth = this.currentResolution.gridCols * this.scaledTileSize;
      const totalHeight = this.currentResolution.gridRows * this.scaledTileSize;
      const baseOffsetX = (this.canvas.width - totalWidth) / 2;
      const baseOffsetY = (this.canvas.height - totalHeight) / 2;
      const offsetX = baseOffsetX + this.offsetX;
      const offsetY = baseOffsetY + this.offsetY;

      // 计算网格坐标
      const gridX =
        (clickX - offsetX) /
        this.scaledTileSize /
        (this.currentResolution.gridCols / 4);
      const gridY =
        (clickY - offsetY) /
        this.scaledTileSize /
        (this.currentResolution.gridRows / 4);
      this.$message.success(
        "横纵坐标:" + " " + gridX.toFixed(4) + "/" + gridY.toFixed(4)
      );
      navigator.clipboard.writeText(
        JSON.stringify("[" + gridX.toFixed(4) + "," + gridY.toFixed(4) + "]")
      );
    },

    // 全屏
    fullScreen() {
      screenfull.toggle();
    },

    // 是否绘制线
    zoomLines() {
      this.lineStatus = !this.lineStatus;
      this.drawMap();
    },

    // 绘制标点
    drawMarkers(offsetX, offsetY) {
      this.markers.forEach((e) => {
        if (e.children) {
          e.children.forEach((el) => {
            if (el.status) {
              if (el.children) {
                el.children.forEach((marker) => {
                  // 基础分辨率（标点原始坐标基于的分辨率）
                  const baseCols = 4; // 4×4基础网格
                  const baseRows = 4;

                  // 当前分辨率
                  const currentCols = this.currentResolution.gridCols;
                  const currentRows = this.currentResolution.gridRows;

                  // 计算归一化坐标
                  const normalizedX = marker[0] / baseCols;
                  const normalizedY = marker[1] / baseRows;

                  // 转换到当前分辨率下的网格坐标
                  const currentGridX = normalizedX * currentCols;
                  const currentGridY = normalizedY * currentRows;

                  // 计算屏幕坐标
                  const screenX = offsetX + currentGridX * this.scaledTileSize;
                  const screenY = offsetY + currentGridY * this.scaledTileSize;

                  // // 绘制标点
                  // this.ctx.beginPath();
                  // this.ctx.arc(screenX, screenY, 8, 0, Math.PI * 2);
                  // // this.ctx.fillStyle = marker.color;
                  // this.ctx.fill();
                  // this.ctx.strokeStyle = "#fff";
                  // this.ctx.lineWidth = 2;
                  // this.ctx.stroke();
                  const img = this.markerImages[el.value];
                  if (img && img.complete) {
                    // 绘制图片，居中显示
                    const imgSize = 30; // 图片显示尺寸
                    this.ctx.drawImage(
                      img,
                      screenX - imgSize / 2, // x坐标
                      screenY - imgSize / 2, // y坐标
                      imgSize, // 宽度
                      imgSize // 高度
                    );
                  }
                });
              }
            }
          });
        }
      });
    },

    async loadMarkerImages() {
      // 收集所有唯一的value值
      const uniqueValues = [
        ...new Set(this.flatMarkers.map((marker) => marker)),
      ];
      const imagePromises = uniqueValues.map((value) => {
        return new Promise((resolve) => {
          const img = new Image();
          img.onload = () => {
            this.markerImages[value] = img;
            resolve();
          };
          img.onerror = () => {
            console.warn(`标点图片加载失败: ${value}`);
            resolve();
          };
          console.log(value, "vvvv");
          img.src = require(`@/assets/images/rocom/logo/content/${value}.png`);
        });
      });
      await Promise.all(imagePromises);
    },

    // 扁平化
    flattenMarkers(data) {
      const markers = [];
      data.forEach((e) => {
        // 无需取第一层（因为第一层不需要标点）
        // markers.push(e.value);
        if (e.children) {
          e.children.forEach((el) => {
            markers.push(el.value);
          });
        }
      });

      return markers;
    },

    // 关闭开启点位
    columnsHandle(item, items) {
      items.status = !items.status;
      // 如果子菜单全部开启或关闭，父菜单跟随改变
      if (allEqual(item.children)) {
        item.status = item.children[0].status;
      }
      function allEqual(arr) {
        return arr.every((val) => val.status === arr[0].status);
      }

      this.drawMap();
    },

    handleClickTitle(item) {
      item.status = !item.status;
      item.children.forEach((e) => {
        e.status = item.status;
      });
      this.drawMap();
    },
    handleAllShow(status) {
      this.markers.forEach((e) => {
        e.status = status;
        e.children.forEach((el) => {
          el.status = status;
        });
      });
      this.drawMap();
    },
    handleUrl(itemUrl){
      window.open(itemUrl.url, '_blank');
    }
  },
};
</script>

<style scoped>
@import "./index.scss";
</style>
