# lookalgo.top 域名上线

## 当前状态（2026-10-25）

- 用户确认 `lookalgo.top` 备案尚未完成。
- 当前部署服务器是 `8.133.189.246`，网站服务运行正常，服务器内访问 `/zh-CN` 返回 HTTP 200。
- Next.js 仅监听服务器 `127.0.0.1:3010`；服务器尚未安装 Nginx，也没有监听 80/443。
- 本机 `http://127.0.0.1:3013/zh-CN` 使用 SSH 隧道预览云服务器上的网站，只能在建立隧道的这台电脑访问。

因此，目前部署完成的是服务器运行与本机预览。域名公网入口尚未接通。

阿里云说明：未备案域名指向其中国内地服务器时，网站访问会被阻断。先完成备案，再启用域名入口。参见[阿里云官方说明](https://help.aliyun.com/zh/icp-filing/not-for-the-record-dns-can-access-to-different-areas)。

## 已准备的配置

`deploy/ubuntu/lookalgo.nginx.conf` 将 `lookalgo.top` 的 HTTP 请求转发至 `127.0.0.1:3010`，其他 Host 返回 404。应用继续使用现有 systemd 服务。

该配置尚未正式启用，未开放服务器公网监听，也未修改 DNS 或安全组。

2026-10-25 已在服务器临时回环端口完成预检查：Nginx 配置检查、5 个页面、3 个图标资源、10 个 Next.js 静态资源、根路径 307 跳转、缺失课程 404 和未知 Host 404 均通过。临时进程已停止；Nginx 未安装为系统服务。报告保存在本机 `artifacts/deploy/cloud-domain-preflight.json`。

## 备案完成后的启用顺序

1. 核对实例当前公网 IP；如仍为 `8.133.189.246`，在域名 DNS 中将主机记录 `@` 的 A 记录指向该 IP，清理冲突记录。没有可用 IPv6 时不添加 AAAA 记录。
2. 在实例对应的阿里云安全组中放行公网 TCP 80 和 443。3010 保持仅供服务器本机使用。
3. 将配置文件上传到服务器，安装 Nginx，停用发行版的默认站点，再将此文件安装到 `/etc/nginx/sites-available/lookalgo` 并链接至 `/etc/nginx/sites-enabled/lookalgo`。启用前运行 `nginx -t`；检查通过后启动或重载 Nginx。
4. 先在服务器执行 `curl -I -H 'Host: lookalgo.top' http://127.0.0.1/zh-CN`，再从服务器外访问 `http://lookalgo.top/zh-CN`，分别核对 HTTP 200、页面、课程及静态资源。
5. 为 `lookalgo.top` 签发并安装受信任的 TLS 证书，配置 443 和 HTTP 到 HTTPS 的跳转，验证自动续期；证书未部署前，当前配置只支持 HTTP。
6. 按实际获批的备案号及备案要求更新网站展示信息，最终检查 `https://lookalgo.top/zh-CN`。

参考：[Next.js 自托管与反向代理](https://nextjs.org/docs/app/guides/self-hosting)、[Nginx proxy_pass](https://nginx.org/en/docs/http/ngx_http_proxy_module.html#proxy_pass)。
