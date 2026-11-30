---
title: Spring 事务失效场景与排查实践
date: 2026-11-29 12:10:00
permalink: 2026/11/29/spring-transaction-practice/
description: 从代理机制、方法调用、异常类型和传播行为等角度分析 Spring 事务失效原因，并总结可复用的排查方法。
categories:
  - 编程笔记
tags:
  - Spring
  - 事务
author: MeetPerfect
---

使用 `@Transactional` 不一定能够开启预期的事务。理解 Spring 的代理机制以及事务属性，就能更快定位为什么数据库操作没有回滚。

<!-- more -->

## 事务基于代理实现

Spring 通常通过代理对象拦截方法调用。事务注解只有在方法确实经过代理时才会生效。

```java
@Service
public class OrderService {
    @Transactional
    public void createOrder() {
        // 保存订单和库存
    }

    public void batchCreate() {
        // 同一类中的直接调用不会经过代理
        createOrder();
    }
}
```

上例中，外部调用 `batchCreate()` 时不会因为内部调用 `createOrder()` 自动启动第二层代理拦截。方法级事务应放在需要独立提交或回滚的公开业务入口上。

## 常见失效原因

### 方法不是公开方法

`@Transactional` 通常作用于公开方法。包私有、私有或受保护的方法不应依赖该注解启用代理事务。

### 自调用绕过代理

同一个 Bean 内部直接调用另一个事务方法时，自调用不会经过代理。可以拆分 Service，或注入代理后的服务对象；不要为了绕过边界而滥用代理获取方式。

### 异常被捕获

默认情况下，未捕获的运行时异常或 `Error` 会触发回滚。如果异常在方法内部被捕获且没有重新抛出，事务拦截器无法感知失败：

```java
@Transactional
public void updateAccount() {
    try {
        accountMapper.update();
        throw new RuntimeException("更新失败");
    } catch (RuntimeException ex) {
        // 仅记录日志不会触发回滚
    }
}
```

确实需要回滚时，应抛出异常，或者使用受检异常场景下的 `rollbackFor`。

### 异常类型配置不匹配

Spring 默认对 `RuntimeException` 和 `Error` 回滚。受检异常不会自动回滚：

```java
@Transactional(rollbackFor = Exception.class)
public void importData() throws Exception {
    // 包含受检异常的业务操作
}
```

只在业务确实需要回滚时扩大范围，避免把普通校验异常也纳入回滚。

## 传播行为需要按业务选择

常用传播行为包括：

- `REQUIRED`：加入当前事务，没有事务则创建事务，是默认值。
- `REQUIRES_NEW`：挂起当前事务，创建独立事务。
- `NESTED`：在已有事务中创建保存点，部分回滚由具体数据源支持决定。

不要把并非原子操作的任务放在同一个事务中，也不要为了异常隔离随意使用 `REQUIRES_NEW`。

## 排查步骤

1. 确认异常确实逃出了代理方法。
2. 检查方法是否为公开方法，以及是否存在自调用。
3. 核对异常类型和 `rollbackFor` 配置。
4. 确认数据源、事务管理器与业务代码一致。
5. 分析事务传播行为是否被外层业务覆盖。
6. 使用日志和事务监控验证提交或回滚边界。

最可靠的验证方式，是编写包含提交、回滚和异常捕获场景的集成测试，而不是只依赖本地功能观察。
