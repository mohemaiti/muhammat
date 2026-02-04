<template>
  <div>
    <BackGround>
        <template #btitle>
          <ListTitle title="更换头像"></ListTitle>
        </template>
        <template #list>
          <!-- 上传头像 -->
          <el-upload
            class="avatar-uploader"
            action="https://jsonplaceholder.typicode.com/posts/"
            :show-file-list="false"
            :auto-upload="false"
            :on-change="handleAvatarSuccess">
            <img v-if="imageUrl" :src="imageUrl" class="avatar">
            <i v-else ref="touxiang">
              <div class="avatar-uploader-icon">请选择头像</div>
            </i>
          </el-upload>
            <!-- 上传按钮 -->
          <div class="avatarbtn">
            <el-button
              type="primary"
              class="btn1"
              @click="triggerFileSelect"
            >
              <i class="el-icon-plus"></i> 选择头像
            </el-button>

            <el-button
              type="info"
              class="btn2"
              :disabled="!selectedFile"
              @click="handleUpload"
            >
              <i class="el-icon-upload"></i> 上传图片
            </el-button>
          </div>
        </template>
    </BackGround>
  </div>
</template>

<script>
import BackGround from '@/components/BackGround.vue'
import ListTitle from '@/components/ListTitle.vue'
import { mapState } from 'vuex'
export default {
    name: 'UpdateAvatar',
    components: {
      BackGround,
      ListTitle
    },
    data() {
      return {
        imageUrl: '',
        selectedFile: null
      }
    },
    computed: {
      ...mapState('user', ['useravatar'])
    },
    methods: {
      triggerFileSelect() {
          this.$refs.touxiang.click()
      },
     async handleUpload() {
         await this.$store.dispatch('user/upavatar', this.imageUrl)
        this.$message.success('头像更新成功')
      },
      async handleAvatarSuccess(file) {
        const url = await this.fileToBase64(file.raw)
        this.imageUrl = url
        this.selectedFile = true
        return false
      },
      fileToBase64(file) {
        return new Promise((resolve) => {
          const reader = new FileReader()
          reader.readAsDataURL(file)
          reader.onload = () => resolve(reader.result)
        })
      }
    }

}
</script>

<style lang="less" scoped>
.avatar-uploader .el-upload {
  border: 1px dashed #d9d9d9;
  border-radius: 6px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
}
.avatar-uploader .el-upload:hover {
  border-color: #409EFF;
}
.avatar-uploader-icon {
  font-size: 14px;
  color: #8c939d;
  background-color: #F5F6FA;
  border-radius: 0px 0px 2px 2px;
  width: 226px;
  height: 226px;
  line-height: 226px;
  text-align: center;
}

i {
  font-style: normal;
}
.avatar {
  width: 226px;
  height: 226px;
  display: block;
}

.avatarbtn {
  display: flex;
  justify-content: space-between;
  margin-top: 20px;
  width: 226px;
}

/deep/ .btn1.el-button,
/deep/ .btn2.el-button {
  width: 108px !important;
  height: 32px !important;
  font-size: 14px !important;
  padding: 0, 16px !important;
  display: flex !important;
  align-items: center !important;
  justify-content: center !important;
}

</style>
