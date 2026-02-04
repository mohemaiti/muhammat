<template>
  <div>
    <PostArticle v-if="isshower" @off="off" @guan="guan"></PostArticle>
    <ArticleList @create="create" v-else></ArticleList>
  </div>
</template>

<script>
import PostArticle from '@/components/PostArticle.vue'
import ArticleList from '@/components/ArticleList.vue'
export default {
    name: 'ArticlePage',
    components: {
        PostArticle,
        ArticleList
    },
    data() {
        return {
            isshower: false
        }
    },
    methods: {
        create(zhi) {
            this.isshower = zhi
        },
        off(zhi) {
            this.isshower = zhi
        },
        guan(zhi) {
            this.isshower = zhi
        }
    }
}
</script>

<style>

</style>
