---
title: MyBatis 面试笔记：映射、参数与缓存
date: 2026-11-30 12:40:00
permalink: roadmap/mybatis-interview/
description: 复习 MyBatis Mapper 映射、参数绑定、动态 SQL、一级二级缓存以及事务协作边界。
categories:
  - 面试笔记
tags:
  - MyBatis
  - 面试
author: MeetPerfect
---

MyBatis 面试题的关键是理解 Mapper 方法如何映射到 SQL，以及参数绑定、缓存和事务如何影响最终查询行为。

<!-- more -->

![Mapper 代理解析 SQL、绑定参数、执行 JDBC 并映射结果的流程图](/images/diagrams/mybatis-call-flow.svg)

## `#{}` 和 `${}` 有什么区别？

- `#{}` 使用预编译参数绑定，将值作为参数传给 JDBC，适用于普通数据值，也能降低 SQL 注入风险。
- `${}` 是文本替换，内容会直接拼接进 SQL，不能用它绑定普通值。

动态表名或排序字段无法通过普通 JDBC 参数替代时，必须由程序从白名单中选择受信任标识符，不要直接拼接用户输入。

多个参数时建议使用 `@Param` 指定稳定、清晰的名字：

```java
User findByNameAndStatus(
    @Param("name") String name,
    @Param("status") int status
);
```

对应 SQL 可写为 `WHERE name = #{name} AND status = #{status}`。不要依赖编译参数名是否保留等隐式行为。

## Mapper 接口为什么不需要手写实现类？

MyBatis 为 Mapper 接口生成代理对象。调用接口方法时，框架根据命名空间、方法名和映射配置找到对应 SQL，绑定参数并执行，再将结果映射为返回类型。

注解 SQL 与 XML SQL 都可使用；大型、动态或复杂语句采用 XML 通常更易维护，简单语句可使用注解。

映射结果时，简单字段可以使用自动映射；复杂关联或数据库列名与 Java 属性差异较大时，可定义 `resultMap` 明确列到属性的关系。自动驼峰映射等设置属于显式配置，应确认项目的命名约定后再启用。

## 动态 SQL 解决什么问题？

动态 SQL 根据参数生成不同 SQL 片段，常见元素包括 `<if>`、`<where>`、`<set>` 和 `<foreach>`。应确保参数组合为空时 SQL 仍安全有效，例如更新语句不能在无有效更新列时意外修改整表。

`<foreach>` 常用于生成 `IN` 参数列表，但要考虑集合为空时的行为；可在 Service 层校验空集合，或在 SQL 中明确产生安全条件。批量插入也要留意数据库参数数量、SQL 长度和事务规模。

## MyBatis 的一级和二级缓存是什么？

- **一级缓存**：默认以 SqlSession 为作用范围。同一会话中相同查询可能复用缓存结果；更新、提交、回滚或关闭会影响缓存状态。
- **二级缓存**：以 Mapper 命名空间为范围，需要启用并满足相关配置条件。它跨 SqlSession 共享，要求理解对象序列化、更新失效和一致性边界。

缓存不是默认的性能解法。数据频繁变化、多个写入入口或一致性要求较高时，应评估缓存可能带来的陈旧数据风险。

## `SqlSession` 与 `SqlSessionTemplate` 有什么区别？

原生 `SqlSession` 通常不应作为线程共享对象。Spring 整合时常使用 `SqlSessionTemplate`，它把 Mapper 调用与当前 Spring 管理的事务、会话生命周期连接起来，并负责关闭等资源管理。

业务代码通常注入 Mapper 接口，不自行打开和关闭 `SqlSession`。手工管理会话容易出现事务不同步、连接泄漏或跨线程误用。

## MyBatis 如何参与 Spring 事务？

Spring 将事务管理器绑定的数据源连接用于事务边界内的数据访问。MyBatis 与 Spring 整合后，Mapper 操作可以加入当前 Spring 管理的事务。

事务能否覆盖预期操作，取决于代理调用边界、事务管理器与数据源配置以及异常回滚规则。可结合 [Spring 事务排查笔记](/2026/11/29/spring-transaction-practice/) 和 [SSM 整合实践](/2025/10/02/ssm-integration/) 阅读。

## 常见性能问题从哪里查？

1. 打开安全的 SQL 日志或监控，确认实际 SQL 与参数，不要把敏感值写入公开日志。
2. 查看是否出现 N+1 查询，尤其是循环中逐条查询关联数据的场景。
3. 对实际 SQL 使用 `EXPLAIN`，检查索引与扫描行数。
4. 分页和批处理按数据规模设计，避免一次装载不必要的大结果集。
5. 评估缓存命中与失效行为，不把缓存当作修复慢 SQL 的替代品。

MyBatis 不会自动让 SQL 变快；SQL 质量、索引设计和结果集大小仍由应用设计负责。
