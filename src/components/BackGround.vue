<template>
<div>
    <div class="bg">
        <div class="content">
            <slot name="btitle"></slot>
            <div class="biao">
                <slot name="list"></slot>
            </div>
        </div>
  </div>
</div>
</template>

<script>
export default {
    data() {
      return {}
    }
}
</script>

<style lang="less" scoped>
.bg{
  position: absolute;
  overflow-y: auto;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: #f5f6fa;
  .content{
    margin: 30px;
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
    .biao{
        padding: 30px 30px 30px 30px;
    }
  }
}

.biaodan{
    display: flex;
    justify-content: space-between;
    padding: 20px 30px;
}

</style>
