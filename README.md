# test_cicd

用于验证 eztested CI/CD 接入的示例全栈项目。

## 结构

- `backend/`：Django 后端，提供 `/api/health`、`/api/items`
- `frontend/`：Vite + React 前端
- `.github/workflows/`：后端测试、前端构建、部署流水线

## 本地运行

后端：

```bash
cd backend
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver 8000
```

前端：

```bash
cd frontend
npm install
npm run dev
```

## CI/CD

- `Backend CI`：安装依赖并运行 Django 测试
- `Frontend CI`：安装依赖、构建并运行 Vitest
- `Deploy`：产生 `deploy:dev`、`deploy:staging` 两个部署任务，便于测试部署事件
