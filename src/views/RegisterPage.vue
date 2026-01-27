<template>
  <div class="bg">
    <div class="img">
      <img src="@/assets/登录logo@2x.png" alt="" />
    </div>
    <div class="content">
      <div class="box">
        <div class="biaoti">
          <div class="titel">后台管理系统</div>
          <div class="herf"><span @click="login">去登陆</span></div>
        </div>
        <el-form
          :model="ruleForm"
          status-icon
          :rules="rules"
          ref="ruleForm"
          label-width="100px"
          class="demo-ruleForm"
          label-position="top"
          hide-required-asterisk
        >
          <el-form-item label="用户名" prop="username">
            <el-input placeholder="请输入用户名" v-model="ruleForm.username" class="custom-height-input"></el-input>
          </el-form-item>
          <el-form-item label="密码" prop="password">
            <el-input
              placeholder="请输入密码"
              type="password"
              v-model="ruleForm.password"
              autocomplete="off"
              class="custom-height-input"
            ></el-input>
          </el-form-item>
          <el-form-item label="密码" prop="repassword">
            <el-input
              placeholder="请再次输入密码"
              type="password"
              v-model="ruleForm.repassword"
              autocomplete="off"
              class="custom-height-input"
            ></el-input>
          </el-form-item>
          <el-form-item>
            <el-button class="btn" type="primary" @click="submitForm('ruleForm')">注册</el-button>
          </el-form-item>
        </el-form>
      </div>
    </div>
  </div>
</template>

<script>
import { registerApi } from '@/api/modules/user'

export default {
  name: 'registerPage',
  data() {
    const validatePass = (rule, value, callback) => {
      if (this.ruleForm.repassword !== '') {
        this.$refs.ruleForm.validateField('repassword')
      }
      callback()
    }
    const validatePass2 = (rule, value, callback) => {
      if (value === '') {
        callback(new Error('请再次输入密码'))
      } else if (value !== this.ruleForm.password) {
        callback(new Error('两次输入密码不一致!'))
      } else {
        callback()
      }
    }
    return {
      ruleForm: {
        password: '',
        repassword: '',
        username: ''
      },
      rules: {
        username: [
          { required: true, message: '请输入用户名', trigger: 'blur' },
          {
            min: 1,
            max: 10,
            message: '长度在 1 到 10 个字符',
            trigger: 'blur'
          }
        ],
        password: [
          { required: true, message: '请输入密码', trigger: 'blur' },
          {
            min: 6,
            max: 15,
            message: '长度在 6 到 15 个字符',
            trigger: 'blur'
          },
          { validator: validatePass, trigger: 'blur' }
        ],
        checkPass: [{ validator: validatePass2, trigger: 'blur' }]
      }
    }
  },
  methods: {
    submitForm(formName) {
      this.$refs[formName].validate(async (valid) => {
        if (valid) {
          try {
            await registerApi(this.ruleForm)
            this.$message.success('注册成功啦')
          } catch (error) {}
        } else {
          this.$message.error('请正确填写信息')
          return false
        }
      })
    },
    login() {
      this.$router.push('/login')
    }
  }
}
</script>

<style lang="less" scoped>
.bg {
  position: relative;
  width: 100%;
  min-height: 100vh;
  background-image: url('/src/assets/登录注册bg.svg');
  background-size: cover;
  background-position: center center;
  background-repeat: no-repeat;
  background-attachment: fixed;
}

::v-deep .el-input__inner:focus::placeholder {
  color: #596082;
  font-size: 16px;
}
::v-deep .el-input__inner::placeholder {
  font-size: 16px;
}

::v-deep .el-input__inner {
  height: 48px;
}

::v-deep .el-form-item__label {
  color: #5a607f;
  font-size: 14px;
}

.img {
  position: absolute;
  top: 30px;
  left: 50px;
  img {
    width: 110px;
    height: 48px;
  }
}

.box {
  width: 540px;
  border-radius: 8px;
  box-shadow: 0px 0px 28px 0px rgba(21, 43, 99, 0.08);
  // text-align: center;
  padding: 48px 60px 60px 60px;
  position: relative;
}

.content {
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  z-index: 1;
}

.biaoti {
  text-align: center;
}

.custom-height-input {
  :deep(.el-input__inner) {
    height: 48px !important;
    line-height: 48px !important;
  }
}

.herf {
  color: #1e5eff;
  margin-top: 8px;
  margin-bottom: 40px;
  span {
    cursor: pointer;
  }
}

.titel {
  color: #131523;
  font-size: 32px;
}

.btn {
  width: 100%;
  height: 48px;
}
</style>
