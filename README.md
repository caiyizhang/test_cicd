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

## 泳道一键部署（可选）

在仓库 Secrets 中配置以下变量后，`Deploy` 工作流会在 `deploy:dev` 中调用平台接口，按分支创建/更新泳道：

- `LANE_DEPLOY_URL`：`https://<公共域名>/api/lane/deploy`
- `LANE_DEPLOY_TOKEN`：平台生成的部署 Token
- `LANE_PROJECT_ID`：平台项目 ID

未配置时该步骤会自动跳过。
