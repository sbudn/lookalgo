# lookalgo.top 域名上线

## 当前状态（2026-11-04）

- 用户确认 ICP 备案已经通过，提供的备案号为 `湘ICP备2026051425号`。
- 公网入口：`https://lookalgo.top/zh-CN`；DNS A 记录指向 `8.133.189.246`，未查到 AAAA 记录。
- Nginx 提供公网 80/443 入口，HTTPS 将请求转发至 `127.0.0.1:3010`，应用由 `algo-path.service` 管理。
- HTTP 返回 308，跳转到同一路径和查询参数的 HTTPS 地址；未知 HTTP Host 返回 404。
- 服务器已有 Let’s Encrypt 证书，本次沿用该证书。SAN 为 `lookalgo.top`，到期时间为 **2027-02-02 18:43:14（北京时间）**。
- `certbot.timer` 已启用；证书使用 Nginx 插件验证和安装，2026-11-04 测试续期通过。
- 生产环境文件中的 `SITE_URL` 已是 `https://lookalgo.top`；HTTPS 配置阶段未改应用页面。后续备案展示、关于页及滚动修复需要应用重新构建，记录见 [2026-11-04 发布记录](发布记录-2026-11-04.md)。
- 2026-11-04 21:16 已更新应用至 `61fc0e6`：全站显示备案号，关于页已去除署名占位，页面导航回顶修复已上线。应用版本、验收与回退位置见上述发布记录。

## 配置与续期

仓库配置为 `deploy/ubuntu/lookalgo.nginx.conf`，服务器配置为 `/etc/nginx/sites-available/lookalgo`，通过 `/etc/nginx/sites-enabled/lookalgo` 链接启用。两者 SHA-256 一致：

```text
89817ebe00749aac9c165caf551846046edc13ec9602a42f041bd200edaf3302
```

该配置引用现有 `/etc/letsencrypt/live/lookalgo.top/fullchain.pem`、`privkey.pem` 及 Certbot 生成的 TLS 选项。新服务器必须先签发证书并生成这些文件，再启用此配置。

HTTP 跳转放在 `location /` 内，便于 Certbot 的 Nginx 插件在验证时临时插入 HTTP-01 挑战路径。测试续期成功后，配置已恢复且哈希保持一致。

只读检查：

```bash
systemctl status certbot.timer --no-pager
systemctl list-timers certbot.timer --no-pager
openssl x509 -in /etc/letsencrypt/live/lookalgo.top/fullchain.pem -noout -dates -ext subjectAltName
```

本次已执行的测试续期命令会连接测试 CA，并可能临时修改配置、重载 Nginx；以后在维护窗口按需执行：

```bash
certbot renew --cert-name lookalgo.top --dry-run --no-random-sleep-on-renew
```

## 验收与恢复

本次修改前的配置备份在服务器：

```text
/root/lookalgo-https-backups/20261104T123307Z-41331/lookalgo.conf
```

如需撤销此次 HTTP 跳转配置，在服务器执行以下命令。该备份保留原有 HTTPS，HTTP 会恢复直接提供页面：

```bash
cp -p /root/lookalgo-https-backups/20261104T123307Z-41331/lookalgo.conf /etc/nginx/sites-available/lookalgo &&
nginx -t &&
systemctl reload nginx
```

本机部署日志和公网验收报告保存在 `artifacts/deploy/https-20261104/`。25 项公网检查通过，使用系统信任链验证证书，覆盖主要页面、课程、图标、10 个 Next.js 静态资源、跳转及 404；同时检查页面 canonical 使用正式 HTTPS 地址。

2026-10-25 的隧道预览与临时 HTTP 预检查是历史记录，报告保留在 `artifacts/deploy/cloud-domain-preflight.json`；当前已可通过正式域名公开访问。

参考：[Certbot 续期文档](https://eff-certbot.readthedocs.io/en/stable/using.html#renewing-certificates)、[Nginx HTTPS 配置](https://nginx.org/en/docs/http/configuring_https_servers.html)。
