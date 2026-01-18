import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import path from 'node:path'

// https://vitejs.dev/config/
export default defineConfig({
  //2026年1月16日新加base
  base: './',
  plugins: [
    vue(),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  },
  // 实现跨域
  /* 过程为：
  1.获得/api的源 即http://localhost:5173/api/customer/register      
  2.替换源 把http://localhost:5173/api/customer/register  替换为 http://localhost:8080/api//customer/register
  3.把http://localhost:8080/api/customer/register中的api替换为空 变为http://localhost:8080/customer/register*/
  server:{
    proxy:{
      '/api': {// 获取路径中包含了api的请求
        target:'http://localhost:8080', //后台所在的源
        changeOrigin: true, //修改源
        rewrite:(path)=>path.replace(/^\/api/,'') //把api替换为空
      }
    }
  }
})
