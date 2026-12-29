---
title: 2026 年终小结：把 Go 重新写回手里
date: 2026-12-29 22:48:00
description: 公司几乎全用 AI 开发的一年，我坚持核心逻辑手写、AI 做审查和测试，用 go-shortlink、Estuary Console 和消息中间件对照把手感写回来。
categories:
  - 博客随笔
tags:
  - Go
  - AI
  - 年终小结
author: MeetPerfect
---
今年最大的感受是：公司里几乎全用 AI 开发，交付确实快了。但快有个代价——如果核心逻辑也全交给 AI，手感会慢慢变钝，钝到最后连 AI 写得对不对都判断不了。

所以今年后半段，我给自己定了个小规矩：**核心逻辑自己手写，AI 只做审查和测试。** 项目不求大，求的是每一行都知道为什么这么写。

## 短链接：先把分层写对

第一个练手项目是 go-shortlink，一个纯标准库的短链接服务。创建、跳转、点击统计、健康检查，四个接口，结构上按 Handler → Service → Store 分层，内存 Store 先跑通。

写完它我确认了一件事：分层不是为了好看，是为了以后换 Redis、换 MySQL 的时候不疼。上层不动，只换 Store，这才是分层的意义。

## Estuary Console：让 Agent 并行干活

第二个是 [Estuary Console](https://github.com/MeetPerfect/estuary-console)，一个 Agent 任务运行台：analyst 和 critic 并行分析，summarizer 收尾，支持取消和单 Agent 重试，默认 Mock，也能接 OpenAI 兼容接口。

12 月底给它加了 LLM 逐字流式输出，PR 已经合并进 main。做完这件事，我对 SSE 的理解具体了很多——它不是「把响应切碎」，难的是取消怎么传播、半成品状态怎么收尾。这些细节不亲手写一遍，永远只是概念。

## 消息中间件：把「恰好一次」说清楚

今年还把 Kafka、RabbitMQ、RocketMQ 系统对照了一遍，最后浓缩成三句：

Kafka 是日志，强在回放。幂等生产者加事务，保证的是 Kafka 内部的恰好一次；写库、扣款这种外部副作用，仍要靠业务幂等兜底。

RabbitMQ 是路由，强在分发。confirm 保到交换机，return 保路由到队列，消费 ack 保处理完成，三段缺一不可。

RocketMQ 是业务消息，订单、支付这类场景更顺手。NameServer 只管路由发现，不决定谁当 Master。

能把这三句说利索，比背十页参数有用。

## 自己的地盘

博客迁到了 Cloudflare Pages，推 main 自动部署；GitHub 主页补了 AI 方向的徽章。都是小事，但自己的地盘自己收拾，本身就值得。

## 明年

go-shortlink 接上 Redis 和 MySQL，把换 Store 实现这件事真正走一遍；Estuary Console 本地把 Mock 和真实模型都验一遍；继续手写小项目，保持手感。

AI 写代码的时代，手写不是怀旧，是保持判断力。判断力在，才知道 AI 写的东西对不对。
