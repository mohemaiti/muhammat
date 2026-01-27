<template>
<div>
    <el-dialog :visible.sync="dialogFormVisible" :append-to-body="true" :before-close="handleClose" width="410px">
    <template slot="title">
      <div class="dialog-title">
        <i><img src="@/assets/提示icon.svg" alt="" class="svg"></i>
        <span class="biaoti">{{ mode === 'add' ? '添加分类' : '修改文章分类' }}</span>
      </div>
    </template>
    <div class="form-container">
      <el-form :model="form" :label-width="'68px'" :rules="rules" ref="formRef" hide-required-asterisk>
        <el-form-item label="分类名称" prop="cate_name">
          <el-input class="shuruk" v-model="form.cate_name" placeholder="请输入分类名称"></el-input>
        </el-form-item>
        <el-form-item label="分类别名" prop="cate_alias">
          <el-input class="shuruk" v-model="form.cate_alias" placeholder="请输入分类别名"></el-input>
        </el-form-item>
      </el-form>
    </div>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialog1" class="btn">取 消</el-button>
        <el-button type="primary" @click="add" class="btn">{{ mode === 'add' ? '确 定' : '确认 修改' }}</el-button>
      </div>
    </el-dialog>
    <ChatBox v-model="dialogVisible" tishiinfo="你确定删除该数据吗">
      <template #anniu>
        <el-button @click="dialogVisible = false">取 消</el-button>
        <el-button type="primary" @click="dell">确认删除</el-button>
      </template>
    </ChatBox>
    <div class="bg">
    <div class="content">
      <ListTitle title="文章分类">
        <template #action>
          <el-button type="primary" @click="dialogForm('add')">添加分类</el-button>
        </template>

      </ListTitle>
        <div class="biao">
    <template>
       <el-table
         :data="listfenlei"
         border
         style="width: 100%">
         <el-table-column
           prop="id"
           label="序号"
           width="130">
         </el-table-column>
         <el-table-column
           prop="cate_name"
           label="项目名称"
           width="420">
         </el-table-column>
         <el-table-column
           prop="cate_alias"
           label="分类别名"
           width="350"
           >
         </el-table-column>
             <el-table-column label="操作">
      <template slot-scope="scope">
        <el-button
          type="primary"
          size="mini"
          class="btn2"
          @click="editer(scope.row)">编辑</el-button>
        <el-button
          size="mini"
          type="danger"
          class="btn2"
          @click="shan(scope.row)">删除</el-button>
      </template>
    </el-table-column>
       </el-table>
     </template>
        </div>
    </div>
  </div>
    </div>
</template>

<script>
import { delllist, edit, editcategory } from '@/api/modules/articlelist'
import ListTitle from '@/components/ListTitle.vue'
import { mapState } from 'vuex'
export default {
  components: {
    ListTitle
  },
    data() {
      return {
        mode: 'add',
        dialogFormVisible: false,
        dialogVisible: false,
        form: {
          cate_name: '',
          cate_alias: ''
        },
        id: '',
        rules: {
      cate_name: [
        { required: true, message: '请输入分类名称', trigger: 'blur' },
        { min: 1, max: 10, message: '不能为空，长度为 1-10', trigger: 'blur' }
      ],
      cate_alias: [
        { required: true, message: '请输入分类别名', trigger: 'blur' },
        {
          pattern: /^[a-zA-Z0-9]+$/,
          message: '只能是字母和数字',
          trigger: 'blur'
        },
        { min: 1, max: 15, message: '长度为 1-15', trigger: 'blur' }
      ]
        }
      }
    },
    computed: {
     ...mapState('articlelist', ['listfenlei'])
    },
   async created() {
      this.getlist()
    },
    methods: {
      handleClose(done) {
        this.$confirm('确认关闭？')
          .then(_ => {
        this.resetForm()
            done()
          })
          .catch(_ => {})
      },
      async getlist() {
      try {
        await this.$store.dispatch('articlelist/fenlei')
      } catch (error) {

      }
      },

      shan(row) {
        this.dialogVisible = true
        this.id = row.id
      },

      // 添加新的分类
     async add() {
      try {
      const yanzheng = await this.$refs.formRef.validate()
        if (!yanzheng) {
          return
      }
      const data = this.form
      const editdata = {
        id: this.id,
        ...data
      }
      if (this.mode === 'add') {
        await this.$store.dispatch('articlelist/add', data)
      } else {
        await editcategory(editdata)
      }

        this.dialogFormVisible = false
        this.getlist()
        this.resetForm()
      } catch (error) {

      }
      },

     async dialogForm() {
      this.mode = 'add'
        this.dialogFormVisible = true
      },

      // 编辑获取
     async editer(row) {
      this.mode = 'edit'
      const id = row.id
      const res = await edit(id)
      this.form = res.data
      this.dialogFormVisible = true
      },

     async dell() {
        await delllist(this.id)
        this.dialogVisible = false
        this.getlist()
      },

    resetForm() {
      this.form = {
      cate_name: '',
      cate_alias: ''
      }
    },
    dialog1() {
        this.dialogFormVisible = false
        this.$refs.formRef.resetFields()
      }
}

}
</script>

<style lang="less" scoped>
.bg{
  position: absolute;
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
        padding: 30px;
    }
  }
}

.shuruk{
  width: 280px;
}

.svg{
  height: 24px;
  filter: invert(36%) sepia(90%) saturate(2000%) hue-rotate(205deg);
  vertical-align: middle;
  margin-right: 8px;
  margin-left: 12px;
}

.btn{
  height: 32px !important;
  padding: 5px 16px !important;
  font-size: 14px !important;
  text-align: center !important;
}

.btn2{
  width: 52px !important;
  height: 26px !important;
  padding: 2px 12px !important;
  font-size: 14px !important;
  text-align: center !important;
}

</style>
