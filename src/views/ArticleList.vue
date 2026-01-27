<template>
<div>
    <el-dialog :visible.sync="dialogFormVisible" :append-to-body="true" :before-close="handleClose" width="410px">
    <template slot="title">
      <div class="dialog-title">
        <i><img src="@/assets/提示icon.svg" alt="" class="svg"></i>
        <span class="biaoti">添加分类</span>
      </div>
    </template>
    <div class="form-container">
      <el-form :model="form" :label-width="'68px'">
        <el-form-item label="分类名称">
          <el-input v-model="form.name" placeholder="请输入分类名称"></el-input>
        </el-form-item>
        <el-form-item label="分类别名">
          <el-input v-model="form.alias" placeholder="请输入分类别名"></el-input>
        </el-form-item>
      </el-form>
    </div>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false" class="btn">取 消</el-button>
        <el-button type="primary" @click="dialogFormVisible = false" class="btn">确 定</el-button>
      </div>
    </el-dialog>
    <div class="bg">
    <div class="content">
      <ListTitle title="文章列表"></ListTitle>
        <div class="biaodan">
                  <el-form :inline="true" :model="formInline" class="demo-form-inline">
  <el-form-item label="活动区域">
    <el-select v-model="formInline.user" placeholder="活动区域">
      <el-option label="区域一" value="shanghai"></el-option>
      <el-option label="区域二" value="beijing"></el-option>
    </el-select>
  </el-form-item>
  <el-form-item label="活动区域" class="twoinput">
    <el-select v-model="formInline.region" placeholder="活动区域">
      <el-option label="区域一" value="shanghai"></el-option>
      <el-option label="区域二" value="beijing"></el-option>
    </el-select>
  </el-form-item>
  <el-form-item>
    <el-button type="primary" @click="onSubmit" class="btn">查询</el-button>
    <el-button @click="resetForm('ruleForm')" class="btn">重置</el-button>
  </el-form-item>
</el-form>
<el-button type="primary" class="btn3">主要按钮</el-button>
        </div>
    <div class="biao">
    <template>
       <el-table
         :data="tableData"
         border
         style="width: 100%">
         <el-table-column
           prop="date"
           label="序号"
           width="130">
         </el-table-column>
         <el-table-column
           prop="name"
           label="项目名称"
           width="420">
         </el-table-column>
         <el-table-column
           prop="address"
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
          @click="handleEdit(scope.$index, scope.row)">编辑</el-button>
        <el-button
          size="mini"
          type="danger"
          class="btn2"
          @click="handleDelete(scope.$index, scope.row)">删除</el-button>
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
import ListTitle from '@/components/ListTitle.vue'
export default {
  components: {
    ListTitle
  },
          data() {
      return {
        dialogFormVisible: false,
        tableData: [{
          date: '2016-05-02',
          name: '王小虎',
          address: '上海市普陀区金沙江路 1518 弄'
        }, {
          date: '2016-05-04',
          name: '王小虎',
          address: '上海市普陀区金沙江路 1517 弄'
        }, {
          date: '2016-05-01',
          name: '王小虎',
          address: '上海市普陀区金沙江路 1519 弄'
        }, {
          date: '2016-05-03',
          name: '王小虎',
          address: '上海市普陀区金沙江路 1516 弄'
        }],
        form: {
          name: ''
        },
        formInline: {
          user: '',
          region: ''
        }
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
        padding: 0 30px 30px 30px;
    }
  }
}

.twoinput{
    margin-left: 20px;
}

.biaoti{
  font-weight: 500;
  font-size: 16px;
}

.biaodan{
    display: flex;
    justify-content: space-between;
    padding: 20px 30px;
}

.svg{
  width: 24px;
  height: 24px;
  filter: invert(36%) sepia(90%) saturate(2000%) hue-rotate(205deg);
  vertical-align: middle;
  margin-right: 8px;
}

.dialog-title{
  display: flex;
  align-items: center;

}

.btn{
  width: 60px !important;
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

.btn3{
    height: 32px !important;
    text-align: center;
    padding: 5px 16px !important;
}

</style>
