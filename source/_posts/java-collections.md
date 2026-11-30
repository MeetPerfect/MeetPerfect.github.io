---
title: Java 常用集合用法与避坑指南
date: 2026-11-29 12:20:00
updated: 2026-11-29 12:20:00
permalink: 2026/11/29/java-collections/
description: 总结 List、Map、Set 在日常开发中的选择原则、常用操作、遍历方式与并发集合注意事项。
categories:
  - 编程笔记
tags:
  - Java
  - 集合
author: MeetPerfect
---

集合是 Java 日常开发中使用最频繁的基础工具。合理选择集合类型，既能提高可读性，也能避免遍历、更新和并发场景中的常见问题。

<!-- more -->

## List：保留顺序和重复元素

`ArrayList` 使用连续数组存储元素，随机访问快；在尾部追加通常很快，但中间插入或删除需要移动元素。`LinkedList` 更适合频繁首尾操作，但随机访问较慢。

```java
List<String> names = new ArrayList<>();
names.add("Spring");
names.add("MyBatis");

String first = names.get(0);
names.removeIf(name -> name.startsWith("Test"));
```

日常业务中，除非已经通过基准测试确认需要另一种结构，否则优先使用 `ArrayList`。

## Map：通过键快速查找

`HashMap` 的平均查找、插入和删除时间复杂度为常数级，但不保证迭代顺序。需要保持插入顺序时可以使用 `LinkedHashMap`，需要排序时可以使用 `TreeMap`。

```java
Map<String, Integer> scores = new HashMap<>();
scores.put("Java", 90);
scores.merge("Java", 5, Integer::sum);

Integer score = scores.getOrDefault("Spring", 0);
```

自定义对象作为键时，必须保证 `hashCode()` 与 `equals()` 一致，并尽量使用不可变字段。

## Set：去重且不保证顺序

`HashSet` 适合判断元素是否存在，`LinkedHashSet` 保留插入顺序，`TreeSet` 提供自然排序或自定义排序。

```java
Set<String> tags = new HashSet<>();
tags.add("Java");
tags.add("Java");

// Set 通常以 size 表达集合元素数量
System.out.println(tags.size());
```

## 使用 Stream 处理集合

Stream 适合表达过滤、转换和聚合逻辑，但不应取代所有循环：

```java
List<String> names = List.of("Spring", "MyBatis", "Java");

List<String> upperNames = names.stream()
    .filter(name -> name.length() > 4)
    .map(String::toUpper)
    .sorted()
    .toList();
```

简单遍历、需要修改原集合或局部逻辑较复杂时，普通增强型循环可能更清晰。

## 遍历时不要修改集合结构

以下代码可能抛出并发修改异常：

```java
for (String name : names) {
    if (name.equals("Test")) {
        names.remove(name);
    }
}
```

安全删除应使用迭代器或集合自身的 `removeIf()`：

```java
names.removeIf(name -> name.equals("Test"));
```

## 并发集合

`HashMap` 和 `ArrayList` 不保证线程安全。并发场景需要根据操作特征选择：

- 只读共享：优先使用不可修改集合或复制后只读使用。
- 并发读写 Map：考虑 `ConcurrentHashMap`。
- 生产者消费者队列：考虑 `BlockingQueue`。
- 所有操作需要完全线程安全：不要只依赖外部 `synchronized`，要确认对象本身的语义。

## 实践建议

- 明确集合是否允许重复、是否需要顺序、是否需要排序。
- 优先使用接口声明变量：`List`、`Map`、`Set`。
- 如果集合创建后不再修改，考虑使用不可修改集合。
- 避免把集合用于大对象缓存却缺少淘汰策略。
- 并发场景先确认线程安全边界，再选择集合实现。
