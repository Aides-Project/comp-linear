# Linear

[English](README.md)

## 概述 {#overview}

按团队、项目和周期跟进 Linear 问题。先看阻塞项及近期评论，再决定是否向同事询问进展。

在线登录仍待公开客户端注册、Aides 签名配置及组织准入。独立 MCP 搜索还需要审核工具描述。未开放时不会展示模拟业务数据。

## 功能 {#features}

- 按项目、周期、负责人、状态、标签、标题或截止日期范围筛选。选择问题即可读取详情、评论并复制原文链接。
- 按团队当前可用状态创建问题。逐项核对分派、取消分派、优先级、状态变更或评论。Aides 在写入前比较旧值，写入后回读核实。
- 在「编辑小组件」中可离线预览「本周期阻塞项」的小、中、大三档，预览使用虚构问题。仪表盘仅在线显示当前周期中有未解决阻塞关系的问题和查询时间，不保留离线副本。
- 使用「跟进 Linear 阻塞项」以中英文起草跟进评论。先选定问题，再逐条确认发送。

## 开始使用 {#getting-started}

1. 在兼容的 Aides 工作区安装 Linear 并在领域中启用。服务开放后，前往「账户」选择「Linear 问题」，用本人身份连接。先授予读取权限，确认组织后再继续。
2. 在经批准的 Linear GraphQL 浏览器执行下方只读查询，复制组织及目标团队的 UUID。团队超过 50 个时，可请管理员确认目标团队 UUID。切勿向对话粘贴令牌。
3. 为「团队问题」绑定一个团队，按小写 `组织UUID/团队UUID` 输入。通过切换绑定更换团队或账户，按需开启操作。
4. 选择「显示」及「筛选」后刷新。使用本周期模式前请清空周期筛选。在「更多问题或选项」中复制下一页游标到对应输入框，保持筛选条件并刷新。改变条件后清空游标。选中行即可查看详情和编辑。
5. 如需「Linear MCP 搜索」，另行授权只读连接，仅填写目标团队 UUID。需显式选择此通道，不能用它写入。

~~~graphql
query Setup {
  viewer { organization { id } teams(first: 50) { nodes { id name } } }
}
~~~

## 示例 {#examples}

- 「汇总本周未完成的问题，给每个阻塞项拟一条跟进评论。」先确认本周的起止日期，核对最新评论后选择要发送的条目。
- 「本周期有哪些问题被阻塞？」先看小组件，再打开团队页面查看后续分页。问题完成后可切换到「全部」核实。
- “Draft a comment for the selected blocker. Keep it unsent.”

## 使用条件 {#requirements}

需要 Aides 0.8.6 或更高版本，支持 service v1、生态服务 v2、Chat 摘要 v1 和小组件展示协议 v1。需要网络和可访问目标团队的 Linear 账户。受组织政策、套餐费用及[服务限额](https://linear.app/developers/rate-limiting)约束。组件本身不另收费。权限失效请先检查账户，限流后请等待再刷新。

每页最多显示 12 个问题、每类 25 个选项、5 条评论。省略号表示预览被截短，partial 表示可能还有更多结果。请求失败不能视为没有阻塞项。

## 权限 {#permissions}

[本人 OAuth 与 PKCE](https://linear.app/developers/oauth-2-0-authentication) 使用 `read` 读取。创建和修改问题另需 `issues:create`，评论另需 `comments:create`。宿主仅发送固定的 [GraphQL 操作](https://linear.app/developers/graphql)。[Linear MCP](https://linear.app/docs/mcp) 使用独立的只读授权。展示限于所选资源。本地模型处理需单独选择和审批。以上结果不用于云模型、持久化、索引、向量化或自动化。

逐项检查团队、目标、旧值及改动。订阅者和评论提及的成员可能收到通知。检查和写入之间仍可能发生并发修改。发生冲突请刷新。若未收到回执，先检查原文和活动记录，避免重复提交。

升级时保留现有绑定，申请新权限前核对已关闭的操作。可在「账户」断开连接，并在 Linear 撤销应用授权。移除小组件或卸载组件后，已在 Linear 创建的问题和评论仍保留。

## 开发 {#development}

使用 Node.js 24.12 或更高版本。[工作流固定版本](https://github.com/Aides-Project/components/tree/62a415fbe88026cf3556d43ffaf778fe7aac7020)尚未支持本次改动。验证未发布源码时，请使用支持 `connectors/` 和小组件展示协议 v1 的同版 CLI 和 SDK。将 AIDES_COMPONENT_CLI 设为 cli/index.mts 的绝对路径，检查 `inspect` 输出的 `hostRequirements` 包含 `ecosystemServices` v2 和 `widgetPresentation` v1。按[英文开发步骤](README.md#development)使用合成数据检查契约、语言、版本说明、打包及摘要，勿变更发布工作流。通过隔离客户端加载 `test/fixtures/preview.json`，检查页面和小组件的双语正常、空白、失败和拒绝状态。分发前在获准测试组织复核权限、冲突、回执丢失和撤权。

## 贡献 {#contributing}

遵循[贡献指南](CONTRIBUTING.md)，为每次界面改动补充双语文案及合成测试。升级前请阅读[版本说明](CHANGELOG.md)。

## 许可 {#license}

[MIT](LICENSE)
