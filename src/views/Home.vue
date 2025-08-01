<script setup>
import { ref, computed } from 'vue'
import { ElNotification, ElMessageBox } from 'element-plus'
import HomeFooter from '../components/homeComponents/HomeFooter.vue'

const input = ref('')
const searchInput = ref('')
const editingId = ref(null)

// 数据列表
const dataList = ref([])

//  过滤后的列表
const filteredList = computed(() => {
  return dataList.value.filter(item =>
    item.content.toLowerCase().includes(searchInput.value.toLowerCase())
  )
})

// 处理添加
const handleAdd = () => {
  if (!input.value.trim()) {
    ElNotification({
      title: '错误',
      message: '内容不能为空',
      type: 'error',
    })
    return
  }
  const newItem = {
    id: Date.now(),
    content: input.value,
    timestamp: new Date().toLocaleString()
  }
  dataList.value.push(newItem)
  input.value = ''
  ElNotification({
    title: '成功',
    message: '添加成功',
    type: 'success',
  })
}

// 处理删除
const handleDelete = (id) => {
  ElMessageBox.confirm('确认删除这条记录吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    dataList.value = dataList.value.filter(item => item.id !== id)
    ElNotification({
      title: '成功',
      message: '删除成功',
      type: 'success',
    })
  }).catch(() => {})
}

// 开始编辑
const startEdit = (item) => {
  editingId.value = item.id
  input.value = item.content
}

// 保存编辑
const saveEdit = (id) => {
  if (!input.value.trim()) {
    ElNotification({
      title: '错误',
      message: '内容不能为空',
      type: 'error',
    })
    return
  }
  const item = dataList.value.find(item => item.id === id)
  if (item) {
    item.content = input.value
    item.timestamp = new Date().toLocaleString()
  }
  editingId.value = null
  input.value = ''
  ElNotification({
    title: '成功',
    message: '修改成功',
    type: 'success',
  })
}
</script>

<template>
  <div class="common-layout">
    <el-container>
      <el-header class="header-top" style="margin-right: 60px;">Demo</el-header>
      <el-main class="main-top"> 
        <!-- 输入区域 -->
        <div class="input-container">
          <el-input
            v-model="input"
            style="width: 240px"
            placeholder="请输入内容"
            suffix-icon="Edit"
          />
          <el-button type="primary" class="button" @click="handleAdd">添加</el-button>
        </div>

        <!-- 数据表格 -->
        <div class="table-container">
          <el-table :data="filteredList" style="width: 100%">
            <el-table-column type="selection" width="55" />
            <el-table-column prop="timestamp" label="时间" width="180" />
            <el-table-column prop="content" label="内容" />
            <el-table-column label="操作" width="180">
              <template #default="{ row }">
                <el-button
                  v-if="editingId !== row.id"
                  type="primary"
                  link
                  @click="startEdit(row)"
                >编辑</el-button>
                <el-button
                  v-if="editingId === row.id"
                  type="success"
                  link
                  @click="saveEdit(row.id)"
                >保存</el-button>
                <el-button
                  type="danger"
                  link
                  @click="handleDelete(row.id)"
                >删除</el-button>
              </template>
            </el-table-column>
          </el-table>
        </div>
        <HomeFooter></HomeFooter>
      </el-main> 
    </el-container>  
  </div>  
</template>
<style>
.common-layout {
  padding-top: 5vh;
}

.header-top {
  font-size: 48px;
  font-weight: bold;
  display: flex;
  justify-content: center;
  margin-bottom: 20px;
  color: rgb(99, 80, 117);
  text-shadow: 2px 2px 4px rgba(0,0,0,0.1);
}

.main-top {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.input-container {
  display: flex;
  align-items: center;
  margin-bottom: 20px;
}

.search-container {
  margin-bottom: 20px;
}

.button {
  margin-left: 10px;
  border-radius: 15px;
  padding: 0 20px;
  font-weight: 500;
  transition: all 0.3s;
}

.button:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0,0,0,0.1);
}

.table-container {
  width: 100%;
  max-width: 1000px;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(-5px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>