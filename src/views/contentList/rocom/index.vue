<template>
  <div class="game-list">
    <div class="game-item">
      <a href="/rocom/clxy" class="game-link" v-for="item in gameOptions" :key="item.value">
        <div class="avatar" >
          <img
            :src="item.imgUrl"
            :alt="item.label"
          />
        </div>
        <div class="game-name">{{item.label}}</div>
      </a>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      gameOptions: [
        {
          label: "卡罗西亚大陆",
          value: "clxy",
          imgUrl: require(`@/assets/images/rocom/logo.png`),
        },
      ],
    };
  },
};
</script>

<style lang="scss" scoped>
.game-list {
  width: 80%;
  margin: 20px auto;
  display: flex;
  align-items: center;
  padding: 0 10px;
  .game-item {
    width: 25%;
    padding: 0 10px;
    .avatar {
      width: 100%;
      overflow: hidden;
      img {
        transition: all 0.5s;
      }
    }
    .game-link {
      text-decoration: none;
      .game-name {
        font-size: 18px;
        padding: 15px;
        color: #fff;
        background-color: #000;
        text-align: center;
      }
    }
  }

  .game-link:hover .avatar img {
    transform: scale(1.1);
  }
  .game-link:hover .game-name {
    color: #ffff00;
  }
}
img {
  max-width: 100%;
  vertical-align: middle;
  border: 0;
}
</style>
