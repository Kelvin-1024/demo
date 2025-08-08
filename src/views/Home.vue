<script setup>
import { ref, computed, watch, onMounted, nextTick } from 'vue'
import { ElNotification, ElMessageBox } from 'element-plus'
import { useDataStore } from '../store/dataStore'
import zhCn from 'element-plus/dist/locale/zh-cn.mjs'

const store = useDataStore()
const input = ref('')
const tableRef = ref(null)

const currentPage = ref(1)
const pageSize = ref(5)

const isDialogVisible = ref(false)

const editingItem = ref(null)
const hasFilter = computed(() => store.searchInput !== '')

const paginatedData = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value
  return store.filteredList.slice(start, start + pageSize.value)
})

function openEditDialog(item) {
  editingItem.value = { ...item }
  isDialogVisible.value = true
}

function saveEdit() {
  if (editingItem.value && editingItem.value.content.trim() !== '') {
    store.updateItem(editingItem.value.id, editingItem.value.content)
    isDialogVisible.value = false
    ElNotification({ title: '成功', message: '修改成功', type: 'success' })
  } else {
    ElNotification({ title: '错误', message: '内容不能为空', type: 'error' })
  }
}

function clearSearch() {
  store.setSearchInput('')
  input.value = ''
}

function handleSearch() {
  if (!input.value.trim()) {
    ElMessageBox.alert('搜索内容不能为空', '提示', {
      confirmButtonText: '确定',
      type: 'warning'
    })
    return
  }
  store.setSearchInput(input.value)
}

function handleSelectionChange(selection) {
  store.setSelectedRows(selection)
}

onMounted(async () => {
  await nextTick()
})

watch(currentPage, async () => {
  await nextTick()
})

function handleAdd() {
  if (store.addItem(input.value)) {
    input.value = ''
    ElNotification({ title: '成功', message: '添加成功', type: 'success' })
  } else {
    ElNotification({ title: '错误', message: '内容不能为空', type: 'error' })
  }
}

function handleDelete(id) {
  ElMessageBox.confirm('确认删除这条记录吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    store.deleteItem(id)
    ElNotification({ title: '成功', message: '删除成功', type: 'success' })
  }).catch(() => {})
}

watch(() => store.dataList.length, (len) => {
  const max = Math.ceil(len / pageSize.value)
  if (currentPage.value > max && max > 0) currentPage.value = max
})

watch(() => store.searchInput, () => {
  currentPage.value = 1
})
</script>

<template>
  <div class="common-layout">
    <el-container>
      <el-header class="header-top">Demo</el-header>
      <el-main class="main-top">
        <!-- 输入区域 -->
        <div class="input-container">
          <el-input
            v-model="input"
            style="width: 190px"
            placeholder="请输入内容"
            suffix-icon="EditPen"
          />
          <el-button type="primary" class="button" @click="handleAdd">添加</el-button>
          <el-button type="info" class="button" @click="handleSearch">
            <el-icon><Search /></el-icon> 搜索
          </el-button>
          <el-button v-if="hasFilter" type="danger" class="button" @click="clearSearch">
            <el-icon><Close /></el-icon> 清除搜索
          </el-button>
        </div>

        <!-- 搜索状态提示 -->
        <div v-if="hasFilter" class="search-hint">
          当前搜索: <span class="search-keyword">{{ store.searchInput }}</span>
          <span class="search-count">找到 {{ store.filteredList.length }} 条记录</span>
        </div>
        
        <!-- 数据表格 -->
        <div class="table-container">
          <div class="table-header">
            <span class="table-title"></span>
            <span class="total-count">共 {{ store.dataList.length }} 条记录</span>
          </div>
          <el-table 
            ref="tableRef"
            :data="paginatedData" 
            style="width: 100%"
            @selection-change="handleSelectionChange"
            row-key="id"
            :reserve-selection="true">
            <el-table-column type="selection" width="55" :reserve-selection="true" />
            <el-table-column prop="timestamp" label="时间" width="180" />
            <el-table-column prop="content" label="内容" />
            <el-table-column label="操作" width="180">
              <template #default="{ row }">
                <el-button
                  type="primary"
                  link
                  @click="openEditDialog(row)"
                >编辑</el-button>
                <el-button
                  type="danger"
                  link
                  @click="handleDelete(row.id)"
                >删除</el-button>
              </template>
            </el-table-column>
          </el-table>
        </div>

        <!-- 分页组件 -->
        <div class="pagination-container">
          <el-config-provider :locale="zhCn">
            <el-pagination
              v-model:current-page="currentPage"
              v-model:page-size="pageSize"
              :page-sizes="[5, 10, 20, 50]"
              layout="total, sizes, prev, pager, next, jumper"
              :total="store.filteredList.length"
            />
          </el-config-provider>
        </div>
      </el-main>
    </el-container>

    <!-- 编辑弹框 -->
    <el-dialog v-model="isDialogVisible" title="编辑内容" width="50%">
      <el-input v-if="editingItem" v-model="editingItem.content" placeholder="请输入内容" />
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="isDialogVisible = false">取消</el-button>
          <el-button type="primary" @click="saveEdit">保存</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<style scoped>
.common-layout {
  display: flex;
  flex-direction: column;
  justify-content: center;
  min-height: 100vh;
  color:rgb(214, 112, 129)
}

.header-top {
  padding: 20px 0;
  font-size: 40px;
  font-weight: bold;
  text-align: center;
  margin-bottom: 10px;
}

.main-top {
  padding: 10px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
}

.input-container {
  display: flex;
  justify-content: center;
  gap: 8px;
  margin-bottom: 10px;
}

.search-hint {
  margin-bottom: 8px;
  color: #606266;
  text-align: center;
}

.table-container {
  margin-top: 10px;
  width: 95%;
  padding: 15px;
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
}

.table-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
  font-size: 14px;
}

.pagination-container {
  margin-top: 10px;
  width: 95%;
  padding: 8px;
  background: transparent;
  box-shadow: none;
}

.search-keyword {
  font-weight: bold;
  color: #409eff;
}

.search-count {
  margin-left: 10px;
}

.table-container {
  margin-top: 20px;
  width: 90%;
  padding: 20px;
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
}

.table-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
  font-size: 16px;
}

.total-count {
  font-size: 16px;
  color: #606266;
  font-weight: bold;
}

.pagination-container {
  margin-top: 20px;
  display: flex;
  justify-content: center;
  width: 90%;
  padding: 10px;
  background: transparent;
  box-shadow: none;
}

.el-pagination {
  --el-pagination-button-padding: 0 10px;
  --el-pagination-button-margin: 0 2px;
}
.el-table {
  font-size: 16px;
}

.el-table th {
  font-size: 16px;
  font-weight: bold;
}
</style>
