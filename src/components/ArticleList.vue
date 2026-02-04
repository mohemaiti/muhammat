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
    <ChatBox v-model="dialogVisible" tishiinfo="你确定删除该数据吗">
      <template #anniu>
        <el-button @click="dialogVisible = false">取 消</el-button>
        <el-button type="primary" @click="dell">确认删除</el-button>
      </template>
    </ChatBox>
    <div class="bg">
    <div class="content">
      <ListTitle title="文章列表"></ListTitle>
        <div class="biaodan">
 <el-form :inline="true" :model="formInline" class="demo-form-inline">
  <el-form-item label="文章分类">
    <el-select v-model="formInline.sort" placeholder="请选择分类">
      <el-option v-for="item in listfenlei" :key="item.id" :label="item.cate_name" :value="item.cate_name"></el-option>
    </el-select>
  </el-form-item>
  <el-form-item label="发布状态" class="twoinput">
    <el-select v-model="formInline.state" placeholder="请选择状态">
      <el-option label="已发布" value="已发布"></el-option>
      <el-option label="草稿" value="草稿"></el-option>
    </el-select>
  </el-form-item>
  <el-form-item>
    <el-button type="primary" @click="onSubmit" class="btn">筛选</el-button>
    <el-button @click="resetForm" class="btn">重置</el-button>
  </el-form-item>
</el-form>
<el-button type="primary" class="btn3" @click="wfabu">发布文章</el-button>
        </div>
    <div class="biao">
    <template>
       <el-table
         :data="tableData"
         border
         style="width: 100%">
         <el-table-column
           prop="title"
           label="文章标题"
           width="382">
         </el-table-column>
         <el-table-column
           prop="cate_name"
           label="分类"
           width="120">
         </el-table-column>
         <el-table-column label="发布时间" width="200">
           <template slot-scope="scope">
             {{ formatTime(scope.row.pub_date) }}
           </template>
         </el-table-column>
         <el-table-column
           prop="state"
           label="状态"
           width="200"
           >
         </el-table-column>
             <el-table-column label="操作">
      <template slot-scope="scope">
        <el-button
          type="primary"
          size="mini"
          class="btn2"
          @click="handleEdit(scope.row.id)">修改</el-button>
        <el-button
          size="mini"
          type="danger"
          class="btn2"
          @click="handleDelete(scope.row.id)">删除</el-button>
      </template>
    </el-table-column>
       </el-table>
     </template>
     <template>
  <div class="block">
    <el-pagination
      :key="'pagination-' + page.pagenum + '-' + total"
      @size-change="handleSizeChange"
      @current-change="handleCurrentChange"
      :current-page="page.pagenum"
      :page-sizes="[1, 2, 3, 4, 50]"
      :page-size="page.pagesize"
      layout="total, sizes, prev, pager, next, jumper"
      :total="total"
      class="centerborder">
    </el-pagination>
  </div>
</template>
        </div>
    </div>
  </div>
    </div>
</template>

<script>
import { delarticle } from '@/api/modules/articlelist'
import ListTitle from '@/components/ListTitle.vue'
import { mapState } from 'vuex'
export default {
  components: {
    ListTitle
  },
    data() {
      return {
        total: 0,
        filteredData: [],
        isFiltered: false,
        page: {
          pagenum: 1,
          pagesize: 2
        },
        dialogVisible: false,
        dialogFormVisible: false,
        tableData: [],
        currentPage4: 1,
        delid: '',
        form: {
          name: ''
        },
        formInline: {
          sort: '',
          state: ''
        }
      }
    },
    created() {
      this.getarticlelist()
      this.getlist()
    },
    methods: {
      handleClose(done) {
        this.$confirm('确认关闭？')
          .then(_ => {
            done()
          })
          .catch(_ => {})
      },
      async onSubmit() {
        this.page.pagenum = 1

        const res = await this.$store.dispatch('articlelist/wenzhanglist', {
          pagenum: 1,
          pagesize: 50
        })

        const allData = [...res.data]
        const shai = this.formInline

        let filteredResult = []

        // 两个分类都选了
        if (shai.sort !== '' && shai.state !== '') {
          filteredResult = allData.filter(item =>
            item.cate_name === shai.sort && item.state === shai.state
          )
        } else if (shai.sort !== '') { // 选择了分类
          filteredResult = allData.filter(item => item.cate_name === shai.sort)
        } else if (shai.state !== '') { // 选择了状态
          filteredResult = allData.filter(item => item.state === shai.state)
        } else {
          filteredResult = allData
        }

        this.filteredData = filteredResult
        this.total = filteredResult.length
        this.isFiltered = true

        this.updateTableData()
      },
      updateTableData() {
        if (this.isFiltered) {
          // 筛选状态：从 filteredData 中分页显示
          const start = (this.page.pagenum - 1) * this.page.pagesize
          const end = start + this.page.pagesize
          this.tableData = this.filteredData.slice(start, end)
        } else {
          // 非筛选状态：调用接口
          this.getarticlelist()
        }
      },
      async getlist() {
        await this.$store.dispatch('articlelist/fenlei')
      },
      async resetForm() {
        // 清除筛选条件
        this.formInline.sort = ''
        this.formInline.state = ''

        // 重置状态
        this.isFiltered = false
        this.filteredData = []
        this.page.pagenum = 1
        this.page.pagesize = 2

        // 重新获取原始数据
        await this.getarticlelist()
      },
      async handleEdit(id) {
        await this.$store.dispatch('articlelist/xiugai', id)
        await this.$store.dispatch('articlelist/moshi', 'edit')
        this.$emit('create', true)
      },
       async wfabu() {
          await this.$store.dispatch('articlelist/moshi', 'new')
          this.$emit('create', true)
      },
      handleDelete(id) {
        this.delid = id
        this.dialogVisible = true
      },
      async dell() {
        await delarticle(this.delid)

        // 删除后重新获取数据
        if (this.isFiltered) {
          // 如果是筛选状态，重新执行筛选
          await this.onSubmit()
        } else {
          // 非筛选状态，正常获取
          await this.getarticlelist()
        }

        // 处理页码问题
        if (this.tableData.length === 0 && this.page.pagenum > 1) {
          this.page.pagenum -= 1
          this.updateTableData()
        }

        this.dialogVisible = false
        this.$message.success('删除成功')
      },
      handleSizeChange(shu) {
        this.page.pagesize = shu
        this.page.pagenum = 1
        this.updateTableData()
      },
      handleCurrentChange(shu) {
        this.page.pagenum = shu
        this.updateTableData()
      },
      formatTime(dateStr) {
        const date = new Date(dateStr)
        const y = date.getFullYear()
        const m = (date.getMonth() + 1).toString().padStart(2, '0')
        const d = date.getDate().toString().padStart(2, '0')
        const h = date.getHours().toString().padStart(2, '0')
        const min = date.getMinutes().toString().padStart(2, '0')
        const s = date.getSeconds().toString().padStart(2, '0')
        return `${y}-${m}-${d} ${h}:${min}:${s}`
      },
      async getarticlelist() {
        // 如果是筛选状态，直接返回
        if (this.isFiltered) {
          this.updateTableData()
          return
        }

        try {
          const res = await this.$store.dispatch('articlelist/wenzhanglist', this.page)
          this.tableData = res.data
          this.total = res.total
        } catch (error) {
          console.error(error)
        }
      }
    },
    computed: {
      ...mapState('articlelist', ['articlelistings', 'listfenlei', 'articletotal'])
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

.block{
  margin-top: 35px;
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
