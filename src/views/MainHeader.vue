<script setup>
import router from '../router'

const isHome = () => {
  router.push('/home')
}

const isAbout = () => {
  router.push('/about')
}
</script>

<template>
  <el-menu
    :default-active="activeIndex"
    class="el-menu-demo"
    mode="horizontal"
    :ellipsis="false"
    @select="handleSelect"
  >
    <!-- 左侧菜单项 -->
    <el-menu-item index="home" class="left-spaced" @click="isHome">
      <el-icon><House /></el-icon>主页
    </el-menu-item>
    <el-menu-item index="about" @click="isAbout">
      <el-icon><Document /></el-icon>功能清单
    </el-menu-item>
    <!-- 右侧菜单项 -->
    <el-menu-item index="github" class="align-right">
      <a href="https://github.com" target="_blank" class="github-link">
        <el-icon><TopLeft /></el-icon> GitHub
      </a>
    </el-menu-item>
  </el-menu>
</template>

<style scoped>
.el-menu-demo {
  display: flex;
  width: 100%;
  padding: 0 20px;
}

.el-menu--horizontal > .el-menu-item {
  position: relative;
  border-bottom: none !important;
}

.el-menu-item.is-active::after,
.el-menu-item:not(.is-disabled):hover::after {
  content: "";
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 90px;
  height: 2px;
  background-color: var(--el-color-primary);
}

.el-menu--horizontal > .el-menu-item.left-spaced {
  margin-right: 20px;
  padding-left: 10px;
}

.el-menu--horizontal > .el-menu-item.align-right {
  margin-left: auto;
  padding: 0;
}

.github-link {
  display: flex;
  align-items: center;
  justify-content: center;
  color: inherit;
  text-decoration: none;
  font-size: 14px;
  width: 100%;
  height: 100%;
  padding: 0 20px;
}

.github-link:hover {
  color: #409eff;
}

.el-icon {
  margin-right: 5px;
}
</style>
