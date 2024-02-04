<template>
  <div class="gomoku-layout">
    <div class="btn-group" v-if="gameOver || isSuccess === 3">
      <el-button
        class="button"
        @click="setGomoku"
        v-if="gameOver"
        :disabled="isSuccess === 3"
        >重新开始</el-button
      >
      <el-button
        class="button"
        type="success"
        @click="goSystem"
        v-if="isSuccess === 3"
        >跳转系统</el-button
      >
    </div>
    <canvas
      id="chess"
      width="450px"
      height="450px"
      :style="
        gameOver || isSuccess === 3
          ? 'border-radius: 0 0 10px 10px'
          : 'border-radius: 10px'
      "
    ></canvas>
  </div>
</template>

<script>
export default {
  data() {
    return {
      gameOver: false,
      isSuccess: 0,
      getConfig: JSON.parse(JSON.stringify(this.$store.getters.useConfig)),
    };
  },
  mounted() {
    this.setGomoku();
  },
  methods: {
    goSystem(){
        this.$router.push("/system");
    },
    setGomoku() {
      /**
       * UI
       * @author Airing
       */

      var canvas = document.getElementById("chess");
      var context = canvas.getContext("2d");
      var me = true; // 判断该轮黑白棋落子权
      // var over = false; // 判断游戏是否结束
      var chessBoard = []; // 棋盘二维数组,存储棋盘信息

      /**
       * 开始按钮逻辑:初始化棋盘,并让电脑黑棋先行(7,7)位置
       */
      const startGame = () => {
        // 初始化棋盘信息
        for (var i = 0; i < 15; i++) {
          chessBoard[i] = [];
          for (var j = 0; j < 15; j++) {
            chessBoard[i][j] = 0;
          }
        }

        // 清除棋盘
        cleanChess();
        // 绘制棋盘
        drawChess();

        // 轮到玩家(白棋)行棋
        me = true;
        // 重置游戏结束标志
        this.gameOver = false;

        // 初始化赢法统计数组
        for (var i = 0; i < count; i++) {
          myWin[i] = 0;
          airingWin[i] = 0;
        }

        // 让电脑先行，(7,7)处绘制黑棋，并存储信息
        oneStep(7, 7, false);
        chessBoard[7][7] = 2;
      };

      /**
       * 清除棋盘
       */
      function cleanChess() {
        context.fillStyle = "#FFFFFF";
        context.fillRect(0, 0, canvas.width, canvas.height);
      }

      /**
       * 绘制棋盘
       */
      function drawChess() {
        for (var i = 0; i < 15; i++) {
          context.strokeStyle = "#BFBFBF";
          context.beginPath();
          context.moveTo(15 + i * 30, 15);
          context.lineTo(15 + i * 30, canvas.height - 15);
          context.closePath();
          context.stroke();
          context.beginPath();
          context.moveTo(15, 15 + i * 30);
          context.lineTo(canvas.width - 15, 15 + i * 30);
          context.closePath();
          context.stroke();
        }
      }

      /**
       * 绘制棋子
       * @param i     棋子x轴位置
       * @param j     棋子y轴位置
       * @param me    棋子颜色
       */
      function oneStep(i, j, me) {
        context.beginPath();
        context.arc(15 + i * 30, 15 + j * 30, 13, 0, 2 * Math.PI);
        context.closePath();
        var gradient = context.createRadialGradient(
          15 + i * 30 + 2,
          15 + j * 30 - 2,
          13,
          15 + i * 30 + 2,
          15 + j * 30 - 2,
          0
        );
        if (me) {
          gradient.addColorStop(0, "#D1D1D1");
          gradient.addColorStop(1, "#F9F9F9");
        } else {
          gradient.addColorStop(0, "#0A0A0A");
          gradient.addColorStop(1, "#636766");
        }
        context.fillStyle = gradient;
        context.fill();
      }

      /**
       * canvas 鼠标点击事件
       * @param e
       */
      canvas.onclick = (e) => {
        if (this.gameOver) {
          return;
        }

        var x = e.offsetX;
        var y = e.offsetY;
        var i = Math.floor(x / 30);
        var j = Math.floor(y / 30);

        // 如果该位置没有棋子,则允许落子
        if (chessBoard[i][j] == 0) {
          // 绘制棋子(玩家)
          oneStep(i, j, me);
          // 改变棋盘信息(该位置有棋子)
          chessBoard[i][j] = 1;

          // 遍历赢法统计数组
          for (var k = 0; k < count; k++) {
            if (wins[i][j][k]) {
              // 如果存在赢法,则玩家此赢法胜算+1(赢法为5胜取胜)
              myWin[k]++;
              // 如果存在赢法,则电脑此赢法胜算赋值为6(永远不等于5,永远无法在此处取胜)
              airingWin[k] = 6;
              // 玩家落子后,此处赢法数组凑够5,玩家取胜
              if (myWin[k] == 5) {
                window.alert("You Win");
                // 游戏结束
                this.gameOver = true;
              }
            }
          }
          //airingGo2()

          // 如果游戏没有结束,轮到电脑行棋
          if (!this.gameOver) {
            me = !me;
            airingGo();
          }
        }
      };
      /**
       * AI
       * @author Airing
       */

      var wins = []; // 赢法统计数组
      var count = 0; // 赢法统计数组的计数器

      // 初始化赢法统计数组
      for (var i = 0; i < 15; i++) {
        wins[i] = [];
        for (var j = 0; j < 15; j++) {
          wins[i][j] = [];
        }
      }

      var myWin = [];
      var airingWin = [];

      // 阳线纵向90°的赢法
      for (var i = 0; i < 15; i++) {
        for (var j = 0; j < 11; j++) {
          for (var k = 0; k < 5; k++) {
            wins[i][j + k][count] = true;
          }
          count++;
        }
      }

      // 阳线横向0°的赢法
      for (var i = 0; i < 15; i++) {
        for (var j = 0; j < 11; j++) {
          for (var k = 0; k < 5; k++) {
            wins[j + k][i][count] = true;
          }
          count++;
        }
      }

      // 阴线斜向135°的赢法
      for (var i = 0; i < 11; i++) {
        for (var j = 0; j < 11; j++) {
          for (var k = 0; k < 5; k++) {
            wins[i + k][j + k][count] = true;
          }
          count++;
        }
      }

      // 阴线斜向45°的赢法
      for (var i = 0; i < 11; i++) {
        for (var j = 14; j > 3; j--) {
          for (var k = 0; k < 5; k++) {
            wins[i + k][j - k][count] = true;
          }
          count++;
        }
      }

      /**
       * AI
       */
      const airingGo = () => {
        if (this.gameOver) {
          return;
        }

        var u = 0; // 电脑预落子的x位置
        var v = 0; // 电脑预落子的y位置
        var myScore = []; // 玩家的分数
        var airingScore = []; // 电脑的分数
        var max = 0; // 最优位置的分数

        // 初始化分数的二维数组
        for (var i = 0; i < 15; i++) {
          myScore[i] = [];
          airingScore[i] = [];
          for (var j = 0; j < 15; j++) {
            myScore[i][j] = 0;
            airingScore[i][j] = 0;
          }
        }

        // 通过赢法统计数组为两个二维数组分别计分
        for (var i = 0; i < 15; i++) {
          for (var j = 0; j < 15; j++) {
            if (chessBoard[i][j] == 0) {
              for (var k = 0; k < count; k++) {
                if (wins[i][j][k]) {
                  if (myWin[k] == 1) {
                    myScore[i][j] += 200;
                  } else if (myWin[k] == 2) {
                    myScore[i][j] += 400;
                  } else if (myWin[k] == 3) {
                    myScore[i][j] += 2000;
                  } else if (myWin[k] == 4) {
                    myScore[i][j] += 10000;
                  }
                  if (airingWin[k] == 1) {
                    airingScore[i][j] += 220;
                  } else if (airingWin[k] == 2) {
                    airingScore[i][j] += 420;
                  } else if (airingWin[k] == 3) {
                    airingScore[i][j] += 2100;
                  } else if (airingWin[k] == 4) {
                    airingScore[i][j] += 20000;
                  }
                }
              }

              // 如果玩家(i,j)处比目前最优的分数大，则落子在(i,j)处
              if (myScore[i][j] > max) {
                max = myScore[i][j];
                u = i;
                v = j;
              } else if (myScore[i][j] == max) {
                // 如果玩家(i,j)处和目前最优分数一样大，则比较电脑在该位置和预落子的位置的分数
                if (airingScore[i][j] > airingScore[u][v]) {
                  u = i;
                  v = j;
                }
              }

              // 如果电脑(i,j)处比目前最优的分数大，则落子在(i,j)处
              if (airingScore[i][j] > max) {
                max = airingScore[i][j];
                u = i;
                v = j;
              } else if (airingScore[i][j] == max) {
                // 如果电脑(i,j)处和目前最优分数一样大，则比较玩家在该位置和预落子的位置的分数
                if (myScore[i][j] > myScore[u][v]) {
                  u = i;
                  v = j;
                }
              }
            }
          }
        }

        oneStep(u, v, false);
        chessBoard[u][v] = 2;

        for (var k = 0; k < count; k++) {
          if (wins[u][v][k]) {
            airingWin[k]++;
            myWin[k] = 6;
            if (airingWin[k] == 5) {
              this.gameOver = true;
              this.isSuccess += 1;
              this.$notify.error({
                title: "很遗憾",
                message:
                  this.isSuccess === 3
                    ? "您输了3场，为您解锁内部功能"
                    : "您输了",
              });
              //   解锁内部功能
              this.getConfig.isInside = true;
              this.$store.commit("SET_USECONFIG", this.getConfig);
            } else if (myWin[k] == 5) {
              this.$notify.success({
                title: "恭喜你",
                message: "您赢了，解锁内部功能",
              });
              this.isSuccess = 3;
            }
          }
        }

        if (!this.gameOver) {
          me = !me;
        }
      };
      startGame();
    },
  },
};
</script>

<style lang="scss" scoped>
.gomoku-layout {
  width: 450px;
  height: 450px;
  margin-left: calc(50% - 225px);
  margin-top: 20px;
}
.btn-group {
  height: 60px;
  width: 450px;
  margin-left: calc(50% - 225px);
  background: #ffffff;
  border-radius: 10px 10px 0 0;
}

.button {
  margin: 10px 12px;
  width: 200px;
  height: 40px;
}
</style>
