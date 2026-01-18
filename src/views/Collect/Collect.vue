<script setup>
import { ref } from 'vue'; const placeMessages = ref([{
  id: 0,
  name: '',
  miaoshu: '',
  picture: '',
  classify: '',
  state: '',
  price: 0
}])
import { getMyCollectionService, deleteCollectionService } from '@/api/place.js'
import { ElMessage } from 'element-plus';
const getMyCollect = async () => {
  let result = await getMyCollectionService();
  placeMessages.value = result.data;
}
getMyCollect()
// 移除我的收藏
const deletePlace = async (row) => {
  let params={
    placesId:row.id
  }
  console.log(params);
  let result = await deleteCollectionService(params);
  ElMessage.success('已经移除我的收藏');
  getMyCollect()
}
</script>

<template>
  <el-card>
    <span>我的预约</span>
  </el-card>
  <el-table :data="placeMessages" width="100%">
    <el-table-column label="图片" prop="picture" width="180">
      <template #default="{ row }">
        <el-image :src="row.picture" fit="contain" class="img">
        </el-image>
      </template>
    </el-table-column>
    <el-table-column label="场地名" prop="name"></el-table-column>
    <el-table-column label="场地分类" prop="classify"></el-table-column>
    <el-table-column label="价格/h" prop="price"></el-table-column>
    <el-table-column label="操作" class="button-container">
      <template #default="{row}">
        <el-button type="danger" class="right-btn" size="small" @click="deletePlace(row)">取消收藏</el-button>
      </template>
    </el-table-column>
  </el-table>
</template>

<style lang="scss" scoped></style>