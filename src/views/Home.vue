<script setup>
import { ref, computed, watch, nextTick, onMounted } from "vue";
import { ElNotification, ElMessageBox } from "element-plus";
import { useDataStore } from "../store/dataStore";
import Pagination from "../components/homeComponents/Pagination.vue";

const store = useDataStore();
const input = ref("");
const tableRef = ref(null);

const currentPage = ref(1);
const pageSize = ref(5);

const editDialogVisible = ref(false);
const editForm = ref({
  id: null,
  content: "",
});

const hasFilter = computed(() => store.searchInput !== "");

const paginatedData = computed(() => {
  const startIndex = (currentPage.value - 1) * pageSize.value;
  return store.filteredList.slice(startIndex, startIndex + pageSize.value);
});

watch(
  () => store.searchInput,
  () => {
    currentPage.value = 1;
  }
);

watch(
  () => store.dataList.length,
  (newLength) => {
    const maxPage = Math.ceil(newLength / pageSize.value);
    if (currentPage.value > maxPage && maxPage > 0) {
      currentPage.value = maxPage;
    }
  }
);

watch(
  paginatedData,
  () => {
    nextTick(() => {
      restoreSelection();
    });
  },
  { deep: true }
);

const handleSelectionChange = (selection) => {
  const currentPageSelectedIds = selection.map((item) => item.id);
  const currentPageAllIds = paginatedData.value.map((row) => row.id);
  const otherPagesSelectedIds = store.selectedRows.filter(
    (id) => !currentPageAllIds.includes(id)
  );

  const allSelectedIds = [...otherPagesSelectedIds, ...currentPageSelectedIds];
  store.setSelectedRows(allSelectedIds);
};

const restoreSelection = () => {
  if (!tableRef.value) return;

  nextTick(() => {
    tableRef.value.clearSelection();
    
    const selectedIds = new Set(store.selectedRows);
    paginatedData.value.forEach((row) => {
      if (selectedIds.has(row.id)) {
        tableRef.value.toggleRowSelection(row, true);
      }
    });
  });
};

const handleAdd = () => {
  if (store.addItem(input.value)) {
    input.value = "";
    store.setSearchInput("");
    ElNotification({
      title: "成功",
      message: "添加成功",
      type: "success",
    });
  } else {
    ElNotification({
      title: "错误",
      message: "请输入内容",
      type: "error",
    });
  }
};

const handleDelete = (id) => {
  ElMessageBox.confirm("你确定要删除吗？", "提示", {
    confirmButtonText: "确认",
    cancelButtonText: "取消",
    type: "warning",
  })
    .then(() => {
      store.deleteItem(id);
      ElNotification({
        title: "成功",
        message: "删除成功",
        type: "success",
      });
    })
    .catch(() => {});
};

const startEdit = (item) => {
  editForm.value = {
    id: item.id,
    content: item.content,
  };
  editDialogVisible.value = true;
};

const saveEdit = () => {
  if (!editForm.value.content.trim()) {
    ElNotification({
      title: "错误",
      message: "请输入内容",
      type: "error",
    });
    return;
  }

  if (store.updateItem(editForm.value.id, editForm.value.content)) {
    editDialogVisible.value = false;
    ElNotification({
      title: "成功",
      message: "更新成功",
      type: "success",
    });
  }
};

const cancelEdit = () => {
  editDialogVisible.value = false;
  editForm.value = {
    id: null,
    content: "",
  };
};

const clearSearch = () => {
  store.setSearchInput("");
  input.value = "";
};

onMounted(() => {
  store.setSearchInput("");
  input.value = "";
});

const clearSelection = () => {
  store.clearSelectedRows();
  if (tableRef.value) {
    tableRef.value.clearSelection();
  }
};
</script>

<template>
  <div class="common-layout">
    <el-container>
      <el-header class="header-top" style="margin-right: 60px">Demo</el-header>
      <el-main class="main-top">
        <div class="input-container">
          <el-input
            v-model="input"
            style="width: 240px"
            placeholder="请输入内容"
            suffix-icon="EditPen"
          />
          <el-button type="primary" class="button" @click="handleAdd"
            >添加</el-button
          >
          <el-button
            type="info"
            class="button"
            @click="store.setSearchInput(input)"
          >
            <el-icon><Search /></el-icon> 搜索
          </el-button>
          <el-button
            v-if="hasFilter"
            type="danger"
            class="button"
            @click="clearSearch"
          >
            <el-icon><Close /></el-icon> 清除
          </el-button>
        </div>

        <div v-if="hasFilter" class="search-hint">
          查询: <span class="search-keyword">{{ store.searchInput }}</span>
          <span class="search-count"
            >找到 {{ store.filteredList.length }} 条数</span
          >
          <el-button type="text" @click="clearSearch">清除</el-button>
        </div>

        <div class="table-container">
          <div class="table-header">
            <span class="table-title"></span>
            <div class="table-info">
              <span v-if="store.selectedCount > 0" class="selected-count">
                Selected: {{ store.selectedCount }}
                <el-button
                  type="text"
                  size="small"
                  @click="clearSelection"
                  style="margin-left: 8px"
                >
                  清除
                </el-button>
              </span>
              <span class="total-count"
                >总计: {{ store.dataList.length }} 条数</span
              >
            </div>
          </div>
          <el-table
            ref="tableRef"
            :data="paginatedData"
            style="width: 100%"
            @selection-change="handleSelectionChange"
            :row-key="(row) => row.id"
            :reserve-selection="true"
          >
            <el-table-column type="selection" width="55" />
            <el-table-column prop="timestamp" label="时间" width="180" />
            <el-table-column prop="content" label="内容" />
            <el-table-column label="操作" width="180">
              <template #default="{ row }">
                <el-button type="primary" link @click="startEdit(row)"
                  >编辑</el-button
                >
                <el-button type="danger" link @click="handleDelete(row.id)"
                  >删除</el-button
                >
              </template>
            </el-table-column>
            <template #empty>
              <div class="empty-state">
                <el-icon class="empty-icon"><Smoking /></el-icon>
                <p v-if="hasFilter">
                  没有查询到 "{{ store.searchInput }}"
                </p>
                <p v-else>请添加内容</p>
              </div>
            </template>
          </el-table>
          <Pagination
            v-if="store.filteredList.length > pageSize"
            :total="store.filteredList.length"
            v-model:current-page="currentPage"
            :page-size="pageSize"
            @current-change="restoreSelection"
          />
        </div>
      </el-main>
    </el-container>

    <el-dialog
      v-model="editDialogVisible"
      title="Edit Item"
      width="500px"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
    >
      <el-form :model="editForm" label-width="80px">
        <el-form-item label="Content">
          <el-input
            v-model="editForm.content"
            type="textarea"
            :rows="4"
            placeholder="Enter item content"
            autofocus
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="cancelEdit">取消</el-button>
          <el-button type="primary" @click="saveEdit">保存</el-button>
        </span>
      </template>
    </el-dialog>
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
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.1);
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

.button {
  margin-left: 10px;
  border-radius: 15px;
  padding: 0 20px;
  font-weight: 500;
}

.table-container {
  width: 100%;
  max-width: 1000px;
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

.table-info {
  display: flex;
  align-items: center;
  gap: 15px;
}

.selected-count {
  font-size: 12px;
  color: #409eff;
  font-weight: 500;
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

.dialog-footer {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
}
</style>
