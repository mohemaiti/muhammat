<template>
<div>
    <div class="content">
        <div class="title">
            <div class="text">{{ title }}</div>
            <div>
                <slot name="action"></slot>
                <!-- <el-button type="primary" @click="dialogFormVisible = true">添加分类</el-button> -->
            </div>
        </div>
    </div>
  </div>
</template>

<script>
export default {
          data() {
      return {

      }
    },
    props: {
        title: {
            type: String
        }
    }
}
</script>

<style lang="less" scoped>
.content{
  background-color: #fff;
  border-radius: 4px;
  .title{
      display: flex;
      justify-content: space-between;
      align-items: center;
      height: 68px;
      border-bottom: 1px solid rgba(231,231,231,1);
      padding: 0 30px 0 30px;
  }
}

</style>
