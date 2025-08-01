<script setup>
import { ref, computed } from 'vue'
import { ElNotification, ElMessageBox } from 'element-plus'
import { Search, Close, Document } from '@element-plus/icons-vue'
// import HomeFooter from '../components/homeComponents/HomeFooter.vue'
import { useDataStore } from '../store/dataStore'

const store = useDataStore()
const input = ref('')
const editingId = ref(null)

// 计算属性：是否有搜索过滤
const hasFilter = computed(() => store.searchInput !== '')

// 处理添加
const handleAdd = () => {
  if (store.addItem(input.value)) {
    // 清空输入框，但不改变搜索状态
    input.value = ''
    // 清空搜索，确保所有项目都可见
    store.setSearchInput('')
    ElNotification({
      title: '成功',
      message: '添加成功',
      type: 'success',
    })
  } else {
    ElNotification({
      title: '错误',
      message: '内容不能为空',
      type: 'error',
    })
  }
}

// 处理删除
const handleDelete = (id) => {
  ElMessageBox.confirm('确认删除这条记录吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    store.deleteItem(id)
    ElNotification({
      title: '成功',
      message: '删除成功',
      type: 'success',
    })
  }).catch(() => {})
}

// 开始编辑
const startEdit = (item) => {
  // 先清空搜索，确保所有项目都可见
  store.setSearchInput('')
  // 然后设置编辑状态
  editingId.value = item.id
  input.value = item.content
}

// 保存编辑
const saveEdit = (id) => {
  if (store.updateItem(id, input.value)) {
    const updatedContent = input.value
    editingId.value = null
    input.value = ''
    // 更新搜索内容，确保编辑后的内容能被搜索到
    store.setSearchInput('')
    ElNotification({
      title: '成功',
      message: '修改成功',
      type: 'success',
    })
  } else {
    ElNotification({
      title: '错误',
      message: '内容不能为空',
      type: 'error',
    })
  }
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
            suffix-icon="EditPen"
          />
          <el-button type="primary" class="button" @click="handleAdd">添加</el-button>
          <el-button type="info" class="button" @click="store.setSearchInput(input)">
            <el-icon><Search /></el-icon> 搜索
          </el-button>
          <el-button v-if="hasFilter" type="danger" class="button" @click="store.setSearchInput('')">
            <el-icon><Close /></el-icon> 清除搜索
          </el-button>
        </div>

        <!-- 搜索状态提示 -->
        <div v-if="hasFilter" class="search-hint">
          当前搜索: <span class="search-keyword">{{ store.searchInput }}</span>
          <span class="search-count">找到 {{ store.filteredList.length }} 条记录</span>
          <el-button type="text" @click="store.setSearchInput('')">清除</el-button>
        </div>
        
        <!-- 数据表格 -->
        <div class="table-container">
          <div class="table-header">
            <span class="table-title"></span>
            <span class="total-count">共 {{ store.dataList.length }} 条记录</span>
          </div>
          <el-table :data="store.filteredList" style="width: 100%">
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
            <template #empty>
              <div class="empty-state">
                <el-icon class="empty-icon"><Document /></el-icon>
                <p v-if="hasFilter">没有找到匹配"{{ store.searchInput }}"的记录</p>
                <p v-else>暂无数据，请添加内容</p>
              </div>
            </template>
          </el-table>
        </div>
        <!-- <HomeFooter></HomeFooter> -->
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

.search-hint {
  margin-bottom: 10px;
  padding: 8px 15px;
  background-color: #f0f9ff;
  border-radius: 4px;
  border-left: 3px solid #409eff;
  display: flex;
  align-items: center;
  font-size: 14px;
  color: #606266;
  width: 100%;
  max-width: 1000px;
}

.search-keyword {
  margin: 0 5px;
  font-weight: bold;
  color: #409eff;
}

.search-count {
  margin-left: auto;
  margin-right: 10px;
  font-size: 12px;
  color: #909399;
  background-color: #f4f4f5;
  padding: 2px 8px;
  border-radius: 10px;
}

.table-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
  padding-bottom: 10px;
  border-bottom: 1px solid #ebeef5;
}

.table-title {
  font-size: 16px;
  font-weight: 500;
  color: #303133;
}

.total-count {
  font-size: 12px;
  color: #909399;
}

.empty-state {
  padding: 40px 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: #909399;
}

.empty-icon {
  font-size: 48px;
  margin-bottom: 15px;
  color: #dcdfe6;
}
</style>