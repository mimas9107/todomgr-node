---
name:          "README.md"
description:   "todo manager CLI的網頁儀表板"
created_date:  "2026/06/18 10:00:00"
modified_date: "2026/06/18 10:00:00"
project_version: "1.0.0"
document_version: "1.0.0"
agent_sign: ['gemini cli/current_agent']
---
# todo manager CLI的網頁儀表板
## 技術實做：
呈現目前 todomgr所構建的待辦事項資料庫，
以 nodejs做後端網站APP, 撈出 todomgr的項目, 然後用簡單的 html/css呈現出來, 

* web server以 express庫快速建網站管理路由與管理監聽需求,
* database以 sqlite3獲取 todomgr cli的資料庫,

---
## 網頁呈現：
* 以資料庫中 狀態欄位 區分：
   * pending 橙色背景
   * in_progress 黃色背景
   * done 藍色背景(未來可能是反灰)
* 項目以卡片方式呈現


