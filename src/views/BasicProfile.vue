<template>
  <div>
    <BackGround>
        <template #btitle>
          <ListTitle title="基本资料"></ListTitle>
        </template>
        <template #list>
          <el-form :model="userinfo" :rules="rules" ref="userinfo" label-width="100px" class="demo-ruleForm">
            <el-form-item label="登陆名称">
              <el-input disabled class="inp h-40" :value="userinfo.username"></el-input>
            </el-form-item>
            <el-form-item label="用户昵称" prop="nickname">
              <el-input v-model="userinfo.nickname" class="inp h-40"></el-input>
            </el-form-item>
            <el-form-item label="用户邮箱" prop="email">
              <el-input v-model="userinfo.email" class="inp h-40"></el-input>
            </el-form-item>
            <el-form-item>
              <el-button type="primary" @click="submitForm('ruleForm')">提交修改</el-button>
              <el-button class="btn" type="info" @click="resetForm">重置</el-button>
            </el-form-item>
          </el-form>
        </template>
    </BackGround>
  </div>
</template>

<script>
import { uptateuserinfo, userinfo } from '@/api/modules/user'
import BackGround from '@/components/BackGround.vue'
import ListTitle from '@/components/ListTitle.vue'
export default {
    name: 'BasicProfile',
    components: {
      BackGround,
      ListTitle
    },
    data() {
      return {
        userinfo: {
          nickname: '',
          email: ''
        },
        rules: {
          nickname: [
            { required: true, message: '请输入用户昵称', trigger: 'blur' },
            { min: 1, max: 10, message: '长度在 1 到 10 个字符', trigger: 'blur' }
          ],
          email: [
            { required: true, message: '请输入用户邮箱', trigger: 'blur' },
            {
              type: 'email',
              message: '请输入正确的邮箱地址',
              trigger: ['blur', 'change']
            }
          ]
        }
      }
    },
    created () {
      this.getuserinfo()
    },
    methods: {
      submitForm() {
        this.$refs.userinfo.validate(async (valid) => {
          if (valid) {
            const { id, nickname, email } = this.userinfo
            const res = await uptateuserinfo(id, nickname, email)
            console.log(res)
            this.getuserinfo()
          } else {
            this.$message.error('请检查表单填写是否正确')
            return false
          }
        })
      },
      resetForm() {
        this.userinfo.nickname = ''
        this.userinfo.email = ''
      },
      async getuserinfo () {
        const res = await userinfo()
        this.userinfo = res.data
      }
    }

}
</script>

<style lang="less" scoped>

.inp{
  width: 400px;
}

.inp.h-40 {
  /deep/ .el-input__inner {
    height: 40px !important;
    line-height: 40px !important;
    padding: 0 15px !important;
  }
}

.btn{
  background-color: #EAECF5;
  border: 0;
  color: #0052D9;
  &:hover {
    background-color: #EAECF5;
    border: 0;
    color: #0052D9;
  }
}

</style>
