<template>
  <div>
    <div class="contener" :style="{ color: textColor }">
        <div class="shuzi">
            <p class="number">
                <slot name="number"></slot>
            </p>
            <p class="ti">
                <slot name="ti"></slot>
            </p>
        </div>
        <div class="text"><slot name="text"></slot></div>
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
    background-color: #fff;
    // width: 270px;
    height: 120px;
    .shuzi {
        display: flex;
        height: 88px;
        justify-content: center;
        align-items: baseline;
        // color: #83A2ED;
        padding-top: 30px;
        .number {
            font-size: 30px;
            font-weight: bold;
            line-height: 1;
        }
        .ti {
            font-size: 14px;
            margin-left: 4px;
            line-height: 1.2;
            padding-bottom: 0.2em;
        }
    }
    .text {
        background-color: #E6E9F6 ;
        text-align: center;
        height: 32px;
        line-height: 32px;
        color: #5A607F;
    }
}

</style>
