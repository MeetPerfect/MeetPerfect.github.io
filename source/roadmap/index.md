---
title: 学习路线
date: 2026-11-30 12:00:00
description: 按 Java、Spring、MySQL、MyBatis 和算法整理的学习路线与面试笔记索引。
comments: false
---

这里把基础知识、框架实践和面试复习串成一条可持续更新的路线。每个主题由多篇短文组成，先理解概念，再阅读实践，最后通过面试题检查是否真正掌握。

## 推荐学习顺序

1. **Java 基础**：面向对象、异常、泛型、集合、常用 API。
2. **数据库基础**：SQL、索引、事务、隔离级别和查询优化。
3. **持久层框架**：MyBatis 映射、动态 SQL、缓存和事务边界。
4. **Spring 生态**：IoC、AOP、MVC、声明式事务和项目整合。
5. **综合复习**：结合项目回答设计取舍、故障排查与性能问题。

## Java 基础与面试

建议先掌握语言基础，再深入集合和并发工具。

- [Java 常用集合用法与避坑指南](/2026/11/28/java-collections/)
- [Java 核心面试问题：语言基础、对象与集合](/roadmap/java-interview/)

**后续主题**：泛型与类型擦除、异常设计、JVM 内存与垃圾回收、线程池和并发容器。

## MySQL 与数据库

从 SQL 和表结构开始，逐步理解索引、事务和执行计划。

- [MySQL 面试笔记：索引、事务与查询优化](/roadmap/mysql-interview/)

**后续主题**：锁与死锁排查、慢查询分析、分页优化、主从复制与数据一致性。

## MyBatis

先掌握映射和参数绑定，再理解动态 SQL、缓存与 Spring 事务的协作。

- [MyBatis 面试笔记：映射、参数与缓存](/roadmap/mybatis-interview/)
- [SSM 注解整合实践](/2025/10/02/ssm-integration/)
- [XML 方式声明式事务案例](/2025/09/29/xml-declarative-transaction/)

**后续主题**：插件机制、批量写入、N+1 查询和 SQL 性能检查。

## Spring 与 Spring MVC

从容器和代理机制开始，结合事务与 Web 请求处理理解框架边界。

- [Spring 核心概念：IoC、DI、AOP 与事务](/2025/07/01/spring/)
- [Spring 事务失效场景与排查实践](/2026/11/28/spring-transaction-practice/)
- [Spring 面试笔记：IoC、AOP 与事务代理](/roadmap/spring-interview/)
- [Spring 与 SSM 学习路线中的项目整合](/2025/10/02/ssm-integration/)

**后续主题**：Bean 生命周期、循环依赖、MVC 请求链路、过滤器与拦截器。

## 如何使用这份路线

- 每次聚焦一个主题，读完后尝试不看文章复述概念。
- 面试笔记优先回答“为什么”，再补充定义和代码示例。
- 把自己遇到的真实问题整理成单独文章，并从本页补上链接。
- 路线中的“后续主题”是内容规划，不代表已经发布的文章。
