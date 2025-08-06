import { defineStore } from "pinia";

export const useDataStore = defineStore("data", {
  state: () => ({
    dataList: [],
    searchInput: "",
    selectedRows: [],
  }),

  getters: {
    // 根据搜索关键词筛选数据项
    filteredList: (state) => {
      return state.dataList.filter((item) =>
        item.content.toLowerCase().includes(state.searchInput.toLowerCase())
      );
    },

    // 获取选中项的数量
    selectedCount: (state) => {
      return state.selectedRows.length;
    },
  },

  actions: {
    // 添加
    addItem(content) {
      if (!content.trim()) {
        return false;
      }
      const newItem = {
        // 使用时间戳作为id
        id: Date.now(),
        content: content,
        timestamp: new Date().toLocaleString(),
      };
      this.dataList.push(newItem);
      return true;
    },

    deleteItem(id) {
      // 删除
      this.dataList = this.dataList.filter((item) => item.id !== id);
      this.selectedRows = this.selectedRows.filter((rowId) => rowId !== id);
    },

    // 编辑
    updateItem(id, content) {
      if (!content.trim()) {
        return false;
      }
      const item = this.dataList.find((item) => item.id === id);
      if (item) {
        item.content = content;
        item.timestamp = new Date().toLocaleString();
      }
      return true;
    },

    // 搜索关键词
    setSearchInput(input) {
      this.searchInput = input;
    },

    // 设置选中行
    setSelectedRows(rows) {
      this.selectedRows = rows;
    },

    // 清除所有选中项
    clearSelectedRows() {
      this.selectedRows = [];
    },
  },
  persist: {
    key: 'data-store',
    paths: ['selectedRows'],
    storage: localStorage,
    serializer: {
      serialize: JSON.stringify,
      deserialize: JSON.parse,
    },
  },
});
