<template>
  <div>
<el-dialog
  :visible.sync="dialogVisible"
  :append-to-body="true"
  width="30%"
  :before-close="handleClose">
      <template slot="title">
      <div class="dialog-title">
        <i><img src="@/assets/提示icon.svg" alt="" class="svg"></i>
        <span class="biaoti">{{ biaoti }}</span>
      </div>
    </template>
  <span class="body">{{ tishiinfo }}</span>
  <span slot="footer" class="dialog-footer">
    <slot name="anniu">
    </slot>
    <!-- <el-button @click="dialogVisible = false">取 消</el-button>
    <el-button type="primary" @click="dell">确认删除</el-button> -->
  </span>
</el-dialog>
  </div>
</template>

<script>
export default {
  data() {
    return {
      dialogVisible: this.value
    }
  },
    props: {
        value: {
          type: Boolean,
          default: false
        },
        biaoti: {
            type: String,
            default: '提示'
        },
        tishiinfo: {
            type: String,
            default: '提示'
        }
    },
    methods: {
    handleClose(done) {
        this.$confirm('确认关闭？')
          .then(_ => {
            done()
          })
          .catch(_ => {})
      }
    },
    watch: {
        value: {
           handler(newVal) {
           this.dialogVisible = newVal
          }
        },

        dialogVisible(newVal) {
          this.$emit('input', newVal)
        }
    }

}
</script>

<style lang="less" scoped>
.body{
  margin-left: 32px;
}

.biaoti{
  font-weight: 500;
  font-size: 16px;
}

.svg{
  height: 24px;
  filter: invert(36%) sepia(90%) saturate(2000%) hue-rotate(205deg);
  vertical-align: middle;
  margin-right: 8px;
  margin-left: 12px;
}

.dialog-title{
  display: flex;
  align-items: center;

}

</style>
