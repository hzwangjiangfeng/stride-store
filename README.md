# Stride Store

Stride 是面向消费者的运动品牌自营商城，先从运动鞋商品列表开始。

## 第一阶段

- 使用 Next.js App Router、TypeScript 和 Tailwind CSS 构建 `/products` 页面。
- 从第一阶段起使用 MSW 模拟 `GET /api/products`，提供 12 条运动鞋数据。服务端组件发出的请求由 MSW 的 Node.js 端拦截。
- 每张卡片展示一种配色的商品图片、名称、分类、颜色和价格。
- 手机、平板和桌面端分别每行展示 2、3、4 张卡片。
