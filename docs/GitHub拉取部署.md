# 从 GitHub 拉取代码并部署

流程：本机修改 → Git 提交 → 推送 GitHub → SSH 登录服务器 → 拉取代码 → 编译并运行。

项目已有本地 Git 仓库和 `main` 分支，现已配置并发布到 `https://github.com/sbudn/lookalgo.git`。本机 `origin` 指向该地址。

2026-11-04 的回顶修复、备案展示及关于页调整见 [本次发布记录](发布记录-2026-11-04.md)。生产环境已有运行账号、Bun、systemd 和 Nginx；本次更新只构建应用并切换发布目录，保留现有 HTTPS 与独立环境文件。下文 `from-git.sh` 仍可用于包含基础环境检查的完整安装流程。

## 1. 在 VS Code 发布到 GitHub

1. 打开 `F:\自建网站`，保存修改。
2. 在源代码管理中检查修改，暂存需要发布的代码，并提交。首次发布必须包含 `deploy/ubuntu/install.sh`、`deploy/ubuntu/from-git.sh` 和 `bun.lock`。
3. 按 `Ctrl+Shift+P`，运行 `Publish to GitHub`，需要时登录 GitHub。
4. 仓库名可用 `lookalgo`，建议先选择私有仓库。
5. 完成后打开仓库页面，核对最新提交和部署脚本已经上传。

现有 `.gitignore` 已排除真实 `.env*` 文件、`node_modules`、`.next` 和 `artifacts`；公开示例 `.env.example` 允许提交。本机 SSH 私钥保存在项目目录之外。

后续每次修改都要先提交，再推送；仅在 VS Code 点“提交”不会更新 GitHub。

## 2. SSH 登录云服务器

在本机 PowerShell 执行：

```powershell
ssh -i "C:\Users\13024\.ssh\lookalgo_8_133_189_246" root@8.133.189.246
```

连接使用没有 `.pub` 后缀的私钥。对应的公钥已由用户绑定至阿里云实例。

## 3. 配置服务器读取 GitHub 仓库

公开仓库可以通过 HTTPS 直接克隆。私有仓库建议使用只读 Deploy key。

本机登录阿里云的密钥与服务器读取 GitHub 的 Deploy key 分别用于两段连接。私有仓库读取密钥在服务器上另外生成：

```bash
install -d -m 700 /root/.ssh
ssh-keygen -t ed25519 -f /root/.ssh/lookalgo_github -C lookalgo-github
cat /root/.ssh/lookalgo_github.pub
```

如果该文件已存在，保留已有密钥。复制公钥内容到 GitHub 仓库的 Settings → Deploy keys → Add deploy key；保持只读权限。私钥留在服务器。

按 GitHub 官方说明核对服务器首次连接 GitHub 时显示的 SSH 主机指纹，然后测试：

```bash
ssh -i /root/.ssh/lookalgo_github -o IdentitiesOnly=yes -T git@github.com
```

认证成功时 GitHub 会提示不提供 Shell，这属于正常结果。

## 4. 首次克隆和部署

目标仓库为 `sbudn/lookalgo`。私有仓库需先完成上一节的只读 Deploy key 配置，再执行克隆。

```bash
apt-get update
apt-get install -y git
install -d -m 755 /opt/lookalgo-source
git -c core.sshCommand='ssh -i /root/.ssh/lookalgo_github -o IdentitiesOnly=yes' clone git@github.com:sbudn/lookalgo.git /opt/lookalgo-source
cd /opt/lookalgo-source
git config core.sshCommand 'ssh -i /root/.ssh/lookalgo_github -o IdentitiesOnly=yes'
bash deploy/ubuntu/from-git.sh
```

公开仓库可以改用 `git clone https://github.com/sbudn/lookalgo.git /opt/lookalgo-source`，省略 Deploy key 和 `core.sshCommand` 设置。

`from-git.sh` 导出当前提交，交给现有安装脚本构建。运行目录中不复制 `.git`、未跟踪文件和被忽略的本机文件；已部署的提交号记录在 `/opt/algo-path/current/DEPLOYED_GIT_COMMIT`。

安装脚本会设置独立运行用户、Bun、编译所需交换空间和 systemd 服务。构建成功后切换发布目录，健康检查失败时恢复上一版本。应用监听服务器 `127.0.0.1:3010`。

2026-10-29 新增生产配置流程：首次使用新版脚本时，会从 `.env.example` 创建 `/opt/algo-path/shared/.env.production` 并提示退出。使用 `sudo nano /opt/algo-path/shared/.env.production` 填写实际站点入口和联系方式，再次执行 `bash deploy/ubuntu/from-git.sh`。后续发布保留该文件；修改其中的值后需要重新构建部署。变量说明及 Next.js 生产启动方式见 [环境配置与生产启动](环境配置与生产启动.md)。

## 5. 后续更新

本机提交并推送到 GitHub 后，在服务器执行：

```bash
cd /opt/lookalgo-source &&
git pull --ff-only &&
(
  previous_swappiness=$(sysctl -n vm.swappiness)
  trap 'sysctl -q -w vm.swappiness="$previous_swappiness"' EXIT
  sysctl -q -w vm.swappiness=30
  bash deploy/ubuntu/from-git.sh
)
```

检查服务与部署版本：

```bash
systemctl status algo-path --no-pager
cat /opt/algo-path/current/DEPLOYED_GIT_COMMIT
curl -I http://127.0.0.1:3010/zh-CN
```

服务器源码目录与运行目录分开；更新时在 `/opt/lookalgo-source` 操作。

## 2026-10-25 部署验证结果

- 服务器：`8.133.189.246`，Ubuntu 24.04.2 LTS。
- 源码仓库：`/opt/lookalgo-source`，本次部署提交为 `d0d17373bbeaefbb403f47cb875dde47b5bf68e5`。
- 发布目录：`/opt/algo-path/releases/20261025T055513Z-KR4hWh`，由 `current` 链接指向。
- `algo-path.service` 已运行且已启用开机启动，只监听 `127.0.0.1:3010`。
- 100 个页面（含全部 96 节课程）与 19 个静态资源检查通过，根路径返回 307，不存在的课程返回 404。
- 运行版本与 Git 源码提交一致。验证报告位于本机 `artifacts/deploy/cloud-github-smoke.json`。

本次通过 `lookalgo-deploy.service` 后台构建，内存硬上限最终为 1100 MiB，允许使用 2 GiB 交换空间。云镜像的 `vm.swappiness=0` 导致构建长期回收文件缓存而未使用交换空间；临时调整为 30 后，类型检查和全部 106 项页面预生成完成。构建结束后已恢复原值 0。

后续小内存构建需沿用临时交换策略；上面的更新命令会在结束时恢复原值。后台运行及资源限制仍适用于本机，避免同时执行多轮构建。

## 在本机浏览器预览

本次已建立本机 3013 端口的 SSH 隧道，访问 `http://127.0.0.1:3013/zh-CN` 即可预览云服务器上的生产网站。隧道信息在本机 `artifacts/deploy/cloud-preview-tunnel.json`。

隧道断开后，在本机 PowerShell 重新运行并保持窗口开启：

```powershell
ssh -i "C:\Users\13024\.ssh\lookalgo_8_133_189_246" -N -o ExitOnForwardFailure=yes -L 127.0.0.1:3013:127.0.0.1:3010 root@8.133.189.246
```

上述为 2026-10-25 的隧道预览记录。2026-11-04 已确认备案通过，正式入口为 `https://lookalgo.top/zh-CN`，HTTP 自动跳转至 HTTPS，证书测试续期通过。当前 Nginx 配置、验收及恢复步骤见 [lookalgo 域名上线](lookalgo域名上线.md)。

## 参考

- [VS Code：发布到 GitHub](https://code.visualstudio.com/docs/sourcecontrol/repos-remotes#_publish-to-github)
- [GitHub：只读部署密钥](https://docs.github.com/en/authentication/connecting-to-github-with-ssh/managing-deploy-keys)
- [GitHub：SSH 主机指纹](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/githubs-ssh-key-fingerprints)
