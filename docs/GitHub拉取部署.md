# 从 GitHub 拉取代码并部署

流程：本机修改 → Git 提交 → 推送 GitHub → SSH 登录服务器 → 拉取代码 → 编译并运行。

项目已有本地 Git 仓库和 `main` 分支。当前尚未配置 GitHub 远程仓库；使用 VS Code 的 Git 功能并不代表代码已经上传到 GitHub。

## 1. 在 VS Code 发布到 GitHub

1. 打开 `F:\自建网站`，保存修改。
2. 在源代码管理中检查修改，暂存需要发布的代码，并提交。首次发布必须包含 `deploy/ubuntu/install.sh`、`deploy/ubuntu/from-git.sh` 和 `bun.lock`。
3. 按 `Ctrl+Shift+P`，运行 `Publish to GitHub`，需要时登录 GitHub。
4. 仓库名可用 `lookalgo`，建议先选择私有仓库。
5. 完成后打开仓库页面，核对最新提交和部署脚本已经上传。

现有 `.gitignore` 已排除 `.env*`、`node_modules`、`.next` 和 `artifacts`。本机 SSH 私钥保存在项目目录之外。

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

以下 `OWNER/REPO` 需替换为实际 GitHub 仓库，例如自己的账号和 `lookalgo`。服务器尚未连接 GitHub，当前没有可填写的真实仓库地址。

```bash
apt-get update
apt-get install -y git
install -d -m 755 /opt/lookalgo-source
git -c core.sshCommand='ssh -i /root/.ssh/lookalgo_github -o IdentitiesOnly=yes' clone git@github.com:OWNER/REPO.git /opt/lookalgo-source
cd /opt/lookalgo-source
git config core.sshCommand 'ssh -i /root/.ssh/lookalgo_github -o IdentitiesOnly=yes'
bash deploy/ubuntu/from-git.sh
```

公开仓库可以改用 `git clone https://github.com/OWNER/REPO.git /opt/lookalgo-source`，省略 Deploy key 和 `core.sshCommand` 设置。

`from-git.sh` 导出当前提交，交给现有安装脚本构建。运行目录中不复制 `.git`、未跟踪文件和被忽略的本机文件；已部署的提交号记录在 `/opt/algo-path/current/DEPLOYED_GIT_COMMIT`。

安装脚本会设置独立运行用户、Bun、编译所需交换空间和 systemd 服务。构建成功后切换发布目录，健康检查失败时恢复上一版本。应用监听服务器 `127.0.0.1:3010`。

## 5. 后续更新

本机提交并推送到 GitHub 后，在服务器执行：

```bash
cd /opt/lookalgo-source &&
git pull --ff-only &&
bash deploy/ubuntu/from-git.sh
```

检查服务与部署版本：

```bash
systemctl status algo-path --no-pager
cat /opt/algo-path/current/DEPLOYED_GIT_COMMIT
curl -I http://127.0.0.1:3010/zh-CN
```

服务器源码目录与运行目录分开；更新时在 `/opt/lookalgo-source` 操作。

当前新实例上次生产构建在 TypeScript 检查期间失去 SSH 响应，尚未确认网站启动成功。先恢复 SSH 并确认旧构建状态，再开始从 GitHub 部署，避免同时进行两轮构建。改用 GitHub 拉取不会改变服务器构建所需的资源。

## 参考

- [VS Code：发布到 GitHub](https://code.visualstudio.com/docs/sourcecontrol/repos-remotes#_publish-to-github)
- [GitHub：只读部署密钥](https://docs.github.com/en/authentication/connecting-to-github-with-ssh/managing-deploy-keys)
- [GitHub：SSH 主机指纹](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/githubs-ssh-key-fingerprints)
