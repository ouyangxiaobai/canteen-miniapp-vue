# 食堂订餐小程序与 Vue 管理端

[99源码网 · 项目介绍](https://ym.maptoface.com/archives/53532) · [GitHub](https://github.com/ouyangxiaobai/canteen-miniapp-vue) · [Gitee](https://gitee.com/asdfasdasdfe/canteen-miniapp-vue)

这套食堂订餐系统使用 uni-app 用户端和 Vue 管理端。商家维护菜品和上架信息，用户从小程序下单，配送与评价分别由 dingdanpeisong 和 dingdanpingjia 表记录。

## 原项目运行截图

以下界面来自项目的运行记录，初始化空库后需另行准备本地测试数据。

### 小程序首页

![小程序首页](docs/1.png)

### 按分类浏览菜品

![按分类浏览菜品](docs/2.png)

### 菜品详情

![菜品详情](docs/3.png)

### 后台菜品维护

![后台菜品维护](docs/4.png)

### 后台资讯管理

![后台资讯管理](docs/5.png)

## 初始化数据库

[SQL 脚本](schema.sql) 包含 14 张表的结构。请从仓库根目录启动 MySQL 客户端，使用独立的空库。

~~~sql
CREATE DATABASE ssm3k939 CHARACTER SET utf8mb4;
USE ssm3k939;
SOURCE schema.sql;
~~~

## 部署应用

使用 JDK 8 和 Maven，在 [config.properties](src/main/resources/config.properties) 填写 jdbc_username 与 jdbc_password。运行 `mvn clean package`，将 target/ssm3k939.war 放入 Tomcat 8.5 的 webapps 目录。

将 [小程序目录](src/main/webapp/front/App.vue) 所在文件夹导入 HBuilderX。在 manifest.json 中设置自己的应用标识，核对 [接口地址](src/main/webapp/front/api/base.js)，再编译到微信开发者工具。真机调试需使用设备可访问的服务地址。

### Vue 管理端

进入 [src/main/webapp/admin](src/main/webapp/admin/package.json) 所在目录，检查 src/utils/base.js 和 vue.config.js 的服务地址。建议在隔离的 Node.js 14 开发环境执行以下命令，浏览器打开终端打印的本地地址。

~~~sh
npm install
npm run serve
~~~

管理端发布前可执行 `npm run build`。地图密钥留空，使用地图时需配置自有密钥。公开版已关闭固定口令重置接口，空库需自行配置测试账号和角色。

若 Tomcat 使用 8080 端口，部署上下文设为 `/ssm3k939`，访问 `http://localhost:8080/ssm3k939/`。
请勿将本机数据库口令提交到仓库。

## 功能检查

建立虚构的商家与顾客，录入分类和菜品再上架。使用小程序提交订单，核对 dingdanxinxi，在管理端登记配送，回到用户端检查订单状态。

## 许可与验证范围

自有代码采用 [MIT](LICENSE) 许可，第三方声明与许可保留。安装步骤根据源码和原目录整理，未完成部署测试。旧版框架仅建议在隔离的本地环境中使用。
