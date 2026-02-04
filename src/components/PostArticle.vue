<template>
  <div>
    <ChatBox v-model="dialogVisible" tishiinfo="此操作将导致文章信息丢失，是否继续？">
      <template #anniu>
        <el-button @click="dialogVisible = false">取 消</el-button>
        <el-button type="primary" @click="dell">确认</el-button>
      </template>
    </ChatBox>
    <BackGround>
        <template #btitle>
        <ListTitle :title="isEditMode ? '修改文章' : '写文章'">
          <template #action>
            <div class="off" @click="guanbi"><i class="el-icon-close"></i></div>
          </template>
        </ListTitle>
        </template>
        <template #list>
            <el-form :model="ruleForm" :rules="rules" ref="ruleForm" label-width="100px" class="demo-ruleForm">
              <el-form-item label="文章标题" prop="title">
                <el-input class="shuru" placeholder="请输入标题" v-model="ruleForm.title"></el-input>
              </el-form-item>
              <el-form-item label="文章分类" prop="cate_id">
                <el-select v-model="ruleForm.cate_id" placeholder="请选择分类" class="pick">
                  <el-option v-for="item in listfenlei" :key="item.id" :label="item.cate_name" :value="item.id"></el-option>
                </el-select>
              </el-form-item>
              <el-form-item label="文章内容" required prop="content">
                <CustomRichEditor v-model="ruleForm.content" @blur="$refs.ruleForm.validateField('content')" :error="error"></CustomRichEditor>
              </el-form-item>
              <el-form-item label="文章封面" prop="cover_img">
                    <div class="leftt" @click="triggerFileSelect">
                      <p>选择封面</p>
                    </div>
                    <el-upload
                      class="avatar-uploader"
                      ref="uploadRef"
                       action=""
                      :auto-upload="false"
                      :on-change="handleFileChange">
                      <img v-if="image.imageUrl || ruleForm.cover_img" :src="image.imageUrl || imgadress(ruleForm.cover_img)" class="avatar">
                      <div ref="touxiang" v-else class="avatarshang">点击上方”选择封面”</div>
                    </el-upload>
              </el-form-item>
              <el-form-item>
                <el-button type="primary" @click="publish">{{ isEditMode ? '更新文章' : '发布' }}</el-button>
                <el-button class="btn" type="info" @click="draft">存为草稿</el-button>
              </el-form-item>
            </el-form>
        </template>
    </BackGround>
  </div>
</template>

<script>
import ListTitle from '@/components/ListTitle.vue'
import BackGround from '@/components/BackGround.vue'
import CustomRichEditor from '@/components/CustomRichEditor.vue'
import { mapState } from 'vuex'
import ChatBox from './ChatBox.vue'

export default {
    components: {
        BackGround,
        ListTitle,
        CustomRichEditor,
        ChatBox
    },
    name: 'PostArticle',
    data() {
      return {
        dialogVisible: false,
        isEditMode: false,
        ruleForm: {
          title: '',
          cate_id: '',
          content: '',
          cover_img: '',
          state: ''
        },
        error: false,
        image: {
          imageUrl: ''
        },
        rules: {
          title: [
            { required: true, message: '请输入标题', trigger: 'blur' },
            { min: 1, max: 30, message: '长度在 1 到 30 个字符', trigger: 'blur' }
          ],
          cate_id: [
            { required: true, message: '请选择分类', trigger: 'change' }
          ],
          content: [
            { validator: this.validateContent }
          ],
            cover_img: [
            { required: true, message: '请上传封面图片', trigger: 'change' }
          ]
        }
      }
    },
    computed: {
        ...mapState('articlelist', ['listfenlei', 'articlexiugai', 'moder'])
    },
    created() {
        this.initpage()
        this.getlist()
    },
    methods: {
    initpage() {
        if (this.moder === 'edit') {
          this.imgadress()
          this.isEditMode = true
          this.ruleForm = this.articlexiugai
        } else {
          this.isEditMode = false
        }
      },
      triggerFileSelect() {
          this.$refs.touxiang.click()
      },
      guanbi() {
        this.dialogVisible = true
      },
      dell() {
        this.$emit('off', false)
        this.dialogVisible = false
      },
     async tijiao() {
        this.$refs.ruleForm.validate(async (valid) => {
          if (valid) {
            const formdata = new FormData()
            formdata.append('title', this.ruleForm.title)
            formdata.append('cate_id', this.ruleForm.cate_id)
            formdata.append('content', this.ruleForm.content)
            formdata.append('state', this.ruleForm.state)
            if (this.moder === 'edit') {
              formdata.append('id', this.ruleForm.id)
              console.log('进入了编辑模式')

              // 如果用户没有上传图片
              if (this.ruleForm.cover_img instanceof File) {
                console.log('用户上环图片了')

                formdata.append('cover_img', this.ruleForm.cover_img)
              } else {
                console.log('这个是是地址', this.imgadress(this.ruleForm.cover_img))

                const img = await this.urlToFile(this.imgadress(this.ruleForm.cover_img))
                formdata.append('cover_img', img)
              }

              this.$store.dispatch('articlelist/updata', formdata)
              setTimeout(() => {
               this.$emit('guan', false)
              }, 1000)
            } else {
              formdata.append('cover_img', this.ruleForm.cover_img)
              this.wfabu(formdata)
            }
            this.$refs.ruleForm.resetFields()
            if (this.$refs.uploadRef && this.moder !== 'edit') {
              this.$refs.uploadRef.clearFiles()
              this.image.imageUrl = ''
              this.ruleForm.cover_img = null
            }
          } else {
            this.$message.error('请填写完整')
          }
        })
      },
     async urlToFile(imageUrl, fileName = 'cover.jpg') {
          // 1. 从网络获取图片
          const response = await fetch(imageUrl)
          // 这句代码的意思是：去网上（imageUrl地址）下载这张图片

          // 2. 把响应转换成二进制数据（blob）
          const blob = await response.blob()
          // blob = 二进制大对象，就是图片的原始数据格式

          // 3. 把blob包装成File对象
          const file = new File([blob], fileName, { type: blob.type })
          // File对象 = blob + 文件名 + 文件类型

          return file
      },
      publish() {
        this.ruleForm.state = '已发布'
        this.tijiao()
      },
      draft() {
        this.ruleForm.state = '草稿'
        this.tijiao()
      },
      handleFileChange(contet) {
        this.image.imageUrl = URL.createObjectURL(contet.raw)
        this.ruleForm.cover_img = contet.raw
      },
      async getlist() {
        await this.$store.dispatch('articlelist/fenlei')
      },
      async wfabu (formdata) {
        await this.$store.dispatch('articlelist/fabu', formdata)
      },
        // 验证富文本内容是否为空
      validateContent(rule, value, callback) {
        const text = value.replace(/<[^>]*>/g, '').trim()
        if (!text) {
          callback(new Error('文章内容不能为空'))
          this.error = true
        } else {
          this.error = false
          callback()
        }
      },
      // 拼接地址
      imgadress(adress) {
        if (!adress) return ''

        if (adress.startsWith('http')) return adress
        const dizhi = 'http://big-event-vue-api-t.itheima.net'
        return dizhi + adress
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
.avatarshang {
  font-size: 14px;
  color: #8c939d;
  width: 496px;
  height: 252px;
  line-height: 252px;
  text-align: center;
  background-color: #EEEEEE;
}

.off {
  cursor: pointer;
}

.pick /deep/ .el-input__inner {
  width: 1216px !important;
  height: 40px !important;
}

.shuru /deep/ .el-input__inner {
    height: 40px !important;
}

.leftt{
    color: rgba(0,0,0,0.90);
    border: 1px solid rgba(220,220,220,1);
    border-radius: 3px;
    width: 88px;
    height: 32px;
    text-align: center;
    line-height: 32px;
    font-weight: 400;
    margin-bottom: 16px;
    cursor: pointer;
}
.avatar {
  width: 496px;
  height: 252px;
  display: block;
}

.btn {
    background-color: #E7E7E7;
    border: 0;
    color: #000;

    &:hover {
        background-color: #E7E7E7;
        border: 0;
        color: #000;
    }
}

</style>
