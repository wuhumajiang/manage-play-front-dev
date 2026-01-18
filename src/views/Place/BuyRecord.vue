<script setup>
import { ref } from 'vue';
const dialogFormVisible = ref(false)
const placeMessages = ref([{
  id: 0,
  name: '',
  picture: '',
  classify: '',
  price: 0,
  buyId:null,
  commentStatus:null
}])
import { getRecordService } from "@/api/buy.js";
const getRecord = async () => {
  let result = await getRecordService();
  placeMessages.value = result.data;
}
getRecord()
// 填写评论相关内容
import { addCommentService } from '@/api/comment';
import { ElMessage } from 'element-plus';
const commentModel = ref({
  id:null,
  placeId: 0,
  content: '',
  score: 0
})
const show_dialog = (row) => {
    commentModel.value.placeId = row.id;
    commentModel.value.id=row.buyId;
    // console.log(commentModel.value);
    dialogFormVisible.value = true;
}
const addComment = async () => {
  let result = await addCommentService(commentModel.value)
  ElMessage.success('添加成功')
  dialogFormVisible.value = false;
  getRecord()
}
</script>

<template>
  <el-card>
    <span>我的购买记录</span>
  </el-card>
  <el-table :data="placeMessages" width="100%">
    <el-table-column label="图片" prop="picture" width="180">
      <template #default="scope">
        <el-image :src="scope.row.picture" fit="contain" class="img">
        </el-image>
      </template>
    </el-table-column>
    <el-table-column label="场地名" prop="name"></el-table-column>
    <el-table-column label="场地分类" prop="classify"></el-table-column>
    <el-table-column label="价格/h" prop="price"></el-table-column>
    <el-table-column label="操作" class="button-container">
      <template #default="{row}">
        <el-button type="primary" class="left-btn" size="small" @click="show_dialog(row)" v-if="row.commentStatus==0">填写评论</el-button>
      </template>
    </el-table-column>
    <!-- <el-table-column label="id" prop="buyId"></el-table-column> -->
    <!-- <el-table-column label="状体" prop="commentStatus"></el-table-column> -->
  </el-table>
  <el-dialog v-model="dialogFormVisible" title="填写评论" width="500">
    <el-form>
      <el-input v-model="commentModel.content" placeholder=""></el-input>
      <el-form-item label="评分" prop="score">
        <template #default="{ row }">
          <el-rate v-model="commentModel.score" show-score text-color="#ff9900" score-template="{value} 分"></el-rate>
        </template>
      </el-form-item>
      <el-button type="primary" @click="addComment()">确认</el-button>
    </el-form>
  </el-dialog>
</template>

<style lang="scss" scoped></style>