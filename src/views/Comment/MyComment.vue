<script setup>
import { ref } from 'vue';



const dialogFormVisible = ref(false)
const comment = ref([{
    id: 0,
    placeName: '',
    content: '',
    score: 0
}])
const commentModel = ref({
    id: 0,
    content: '',
    score: 0
})
const placeName = ref('')
import { getMyComment, changeCommentService,deleteCommnentService } from '@/api/comment.js'
import { ElMessage } from 'element-plus';
const get_MyComment = async () => {
    let params = {
        placeName: placeName.value ? placeName.value : null
    }
    let result = await getMyComment(params);
    comment.value = result.data;
}
get_MyComment()
// 修改评论相关内容
const show_dialog = (row) => {
    commentModel.value.id = row.id;
    commentModel.value.content = row.content;
    commentModel.value.score = row.score;
    dialogFormVisible.value = true;
}
const changeComment = async () => {
    let result = await changeCommentService(commentModel.value);
    console.log(commentModel.value);
    ElMessage.success('修改成功');
    dialogFormVisible.value=false;
    get_MyComment();
}
// 删除评论
const deleteComment=async(row)=>{
    let params={
        id:row.id
    }
    let result =await deleteCommnentService(params)
    ElMessage.success('删除成功')
    get_MyComment();
}
</script>

<template>
    <!-- <div>{{ comment.placeName }}</div> -->
    <el-card>
        场地名：
        <el-input v-model="placeName" placeholder="请输入要搜索的场地名" style="width: 40%;"></el-input>
        <el-button type="primary" v-on:click="get_MyComment">搜索</el-button>
    </el-card>
    </hr>
    <el-table :data="comment">
        <el-table-column label="店名" prop="placeName"></el-table-column>
        <el-table-column label="评论内容" prop="content"></el-table-column>
        <el-table-column prop="score" label="评分">
            <template #default="scope">
                <el-rate v-model="scope.row.score" disabled show-score text-color="#ff9900"
                    score-template="{value} 分"></el-rate>
            </template>
        </el-table-column>
        <el-table-column label="操作" class="button-container">
            <template #default="{ row }">
                <el-button type="primary" class="left-btn" size="small" @click="show_dialog(row)">修改评论</el-button>
                <el-button type="danger" class="right-btn" size="small" @click="deleteComment(row)">删除评论</el-button>
            </template>
        </el-table-column>
    </el-table>
    <el-dialog v-model="dialogFormVisible" title="修改评论" width="500">
        <el-form >
            <el-input v-model="commentModel.content" placeholder=""></el-input>
            <el-form-item label="评分" prop="score">
                <template #default="{row}">
                    <el-rate v-model="commentModel.score" show-score text-color="#ff9900"
                        score-template="{value} 分"></el-rate>
                </template>
            </el-form-item>
            <el-button type="primary" @click="changeComment()">确认</el-button>
        </el-form>
    </el-dialog>
</template>

<style lang="scss" scoped>
.button-container {
    overflow: auto;
    /* 避免浮动元素对父元素的影响 */
}

.left-btn {
    float: left;
}

.right-btn {
    float: right;
}
</style>