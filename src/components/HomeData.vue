<template>
  <div>
    <div class="contener">
        <div class="shuzi">
            <p class="number"><slot name="number"></slot></p>
            <div class="text"><slot name="text"></slot></div>
        </div>
        <div class="icon">
            <slot name="icons"></slot>
          <!-- <i class="el-icon-delete"></i> -->
        </div>
    </div>
  </div>
</template>

<script>
export default {
    props: {
        textColor: String
    }

}
</script>

<style lang="less" scoped>
.contener {
    display: flex;
    align-items: center;
    justify-content: space-evenly;
    background-color: #fff;
    // width: 270px;
    height: 120px;
    .shuzi {
        .number {
            font-size: 30px;
            font-weight: bold;
            line-height: 1;
        }
    }
    .text {
        height: 32px;
        line-height: 32px;
        color: #5A607F;
    }
    .icon {
        text-align: center;
        background: #ECF2FE;
        width: 56px;
        height: 56px;
        border-radius: 50%;
        line-height: 50px;
        font-size: 24px;
        color: #2b74ff;
    }
}

</style>
