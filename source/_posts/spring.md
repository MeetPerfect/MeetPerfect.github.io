---
title: Spring 的学习
date: 2025-07-01 11:57:07
permalink: 2025/07/01/spring/
description: 整理 Spring 核心概念，包括 IoC 控制反转、依赖注入（DI）、AOP 面向切面编程、@Transactional 声明式事务与实践建议。
categories:
  - 编程笔记
tags:
  - Spring
author: MeetPerfect
series: Spring 与 SSM 学习路线
series_order: 1
series_posts:
  - title: Spring 的学习
    url: /2025/07/01/spring/
    current: true
  - title: XML 方式声明式事务案例
    url: /2025/09/29/xml-declarative-transaction/
  - title: SSM(Spring+SpringMVC+Mybatis)整合
    url: /2025/10/02/ssm-integration/
related:
  - title: XML 方式声明式事务案例
    url: /2025/09/29/xml-declarative-transaction/
  - title: SSM(Spring+SpringMVC+Mybatis)整合
    url: /2025/10/02/ssm-integration/
  - title: 博客启程
    url: /2025/06/28/hello-world/
---

## Spring 是什么

Spring 是一套用于构建 Java 应用的框架。它提供对象管理、面向切面编程和事务管理等能力，帮助应用降低组件之间的耦合。

<!-- more -->

## IoC 与依赖注入

控制反转（IoC）把对象的创建和依赖关系交给容器管理；依赖注入（DI）则是容器向对象提供其所需的依赖。

例如，服务层依赖数据访问层时，可以将数据访问对象注入服务，而不是在服务内部自行创建：

```java
@Repository
public class UserRepository {
    public User findById(long id) {
        // 查询用户
        return null;
    }
}

@Service
public class UserService {
    private final UserRepository userRepository;

    public UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    public User findUser(long id) {
        return userRepository.findById(id);
    }
}
```

使用组件扫描时，Spring 会发现标注了 `@Repository`、`@Service` 等注解的组件，并将它们注册到容器中。构造器注入能明确表达依赖，也便于编写单元测试。

## AOP

面向切面编程（AOP）用于把日志、权限检查、事务等横切关注点从业务逻辑中分离出来。Spring 通常通过代理对象在方法调用前后执行相应逻辑。使用 AOP 时，应留意代理边界：同一个对象内部的自调用通常不会经过代理。

## 声明式事务

Spring 可通过 `@Transactional` 声明事务边界。应用需要启用事务管理，并配置与数据源对应的事务管理器：

```java
@Configuration
@EnableTransactionManagement
public class TransactionConfig {
}

@Service
public class TransferService {
    @Transactional
    public void transfer(long fromId, long toId, double amount) {
        // 在同一事务中完成转出和转入
    }
}
```

事务通常应放在服务层的业务操作边界。默认情况下，未捕获的运行时异常会触发回滚；若业务需要对受检异常回滚，应显式配置 `rollbackFor`。确保使用的事务管理器与业务访问的数据源一致。

## 实践建议

- 优先使用构造器注入，避免隐藏依赖。
- 将事务放在完整的业务操作边界，而不是单条数据库语句上。
- 通过测试验证事务提交与回滚行为。
- 数据库密码等敏感配置从环境或本地配置读取，不要提交真实凭据。
