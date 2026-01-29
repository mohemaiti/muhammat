<template>
  <div :class="['bian',{'biank' : erro}]">
    <quillEditor
      :value="value"
      @input="handelinput"
      :options="editorOptions">
    </quillEditor>
  </div>
</template>

<script>
import 'quill/dist/quill.core.css'
import 'quill/dist/quill.snow.css'
import 'quill/dist/quill.bubble.css'

import { quillEditor } from 'vue-quill-editor'
export default {
    components: {
        quillEditor
    },
    props: {
      value: {
        type: String,
        default: ''
      },
      error: Boolean
    },
    data() {
    return {
      erro: false,
      editorOptions: {
        placeholder: '请输入文章内容...', // 在这里设置
        theme: 'snow'
      }
    }
  },
  watch: {
    error(newvalue) {
      this.erro = newvalue
    }
  },
  methods: {
    handelinput(content) {
      this.$emit('input', content)
    }
  }

}
</script>

<style lang="less" scoped>
/deep/ .ql-editor.ql-blank::before {
  color: #999 !important;
}

.bian {
  border: 1px solid #dcdfe6;
  border-radius: 4px;
  overflow: hidden;
  background: white;
}

.biank {
  border: 1px solid #F56C6C;
  border-radius: 4px;
  overflow: hidden;
  background: white;
}

/deep/ .quill {
  border: none !important;
}

/deep/ .ql-toolbar {
  border: none !important;
  border-bottom: 1px solid #e4e7ed !important;
  border-top-left-radius: 3px;
  border-top-right-radius: 3px;
}

/deep/ .ql-container {
  border: none !important;
  border-bottom-left-radius: 3px;
  border-bottom-right-radius: 3px;
  min-height: 120px;
}

</style>
