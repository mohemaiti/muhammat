<template>
  <div>
    <BackGround>
        <template #btitle>
          <ListTitle title="重置密码"></ListTitle>
        </template>
        <template #list>
          <el-form :model="userinfo" :rules="rules" ref="passwordForm" label-width="100px" class="demo-ruleForm">
            <el-form-item label="原密码" prop="old_pwd">
              <el-input class="inp h-40" v-model="userinfo.old_pwd" placeholder="请输入原密码"></el-input>
            </el-form-item>
            <el-form-item  label="新密码" prop="new_pwd">
              <el-input v-model="userinfo.new_pwd" class="inp h-40" placeholder="请输入新密码"></el-input>
            </el-form-item>
            <el-form-item label="确认新密码" prop="re_pwd">
              <el-input v-model="userinfo.re_pwd" class="inp h-40" placeholder="请再次输入新密码"></el-input>
            </el-form-item>
            <el-form-item>
              <el-button type="primary" @click="submitForm('ruleForm')">修改密码</el-button>
              <el-button class="btn" type="info" @click="resetForm">重置</el-button>
            </el-form-item>
          </el-form>
        </template>
    </BackGround>
  </div>
</template>

<script>
import { resetpass } from '@/api/modules/user'
import BackGround from '@/components/BackGround.vue'
import ListTitle from '@/components/ListTitle.vue'
export default {
    name: 'ResetPassword',
    components: {
      BackGround,
      ListTitle
    },
    data() {
        const validateRePassword = (rule, value, callback) => {
          if (value === '') {
            callback(new Error('请再次输入密码'))
          } else if (value !== this.userinfo.new_pwd) {
            callback(new Error('两次输入密码不一致!'))
          } else {
            callback()
          }
        }
        const newpass = (rule, value, callback) => {
            if (!value) {
              return callback(new Error('请输入新密码'))
            }
            if (value.length < 6 || value.length > 15) {
              return callback(new Error('密码长度需在6-15位之间'))
            }
            if (value === this.userinfo.old_pwd) {
                return callback(new Error('新密码不能与原密码相同'))
            }
            callback()
        }
      return {
        userinfo: {
          old_pwd: '',
          new_pwd: '',
          re_pwd: ''
        },
        rules: {
          old_pwd: [
            { required: true, message: '请输入原密码', trigger: 'blur' },
            { min: 6, max: 15, message: '长度在 6 到 15 个字符', trigger: 'blur' }
          ],
          new_pwd: [
            { required: true, message: '请输入新密码', trigger: 'blur' },
            { validator: newpass, trigger: 'blur' }
          ],
          re_pwd: [
            { required: true, message: '请再次输入新密码', trigger: 'blur' },
            { validator: validateRePassword, trigger: 'blur' }
          ]
        }
      }
      },
    methods: {
      submitForm() {
        this.$refs.passwordForm.validate(async (valid) => {
          if (valid) {
            try {
              const res = await resetpass(this.userinfo)
              console.log(res)
              this.$message.success('修改成功')
            } catch (error) {

            }
          } else {
            this.$message.error('请检查表单填写是否正确')
            return false
          }
        })
      },
      resetForm() {
        this.$refs.passwordForm.resetFields()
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
