---
title: 项目
date: 2026-11-29 12:00:00
description: MeetPerfect 的个人项目、技术实践与开源仓库。
comments: false
---

这里整理正在维护或已经实践完成的项目与技术成果。项目会随着学习和实践持续补充。

<div class="project-grid">
  <section class="project-card">
    <div class="project-preview project-preview-blog" aria-hidden="true">
      <div class="preview-window-bar"><span></span><span></span><span></span></div>
      <div class="preview-blog-layout">
        <aside>MeetPerfect</aside>
        <main>
          <b>技术笔记</b>
          <i></i><i></i><i></i>
        </main>
      </div>
    </div>
    <div class="project-card-body">
      <div class="project-card-header">
        <i class="fa fa-blog" aria-hidden="true"></i>
        <span class="project-status">已上线</span>
      </div>
      <h2>MeetPerfect 博客</h2>
      <p>基于 Hexo 与 NexT 构建的个人技术博客，包含分类、标签、全文搜索、RSS、评论与 GitHub Actions 自动部署。</p>
      <ul class="project-features">
        <li>Hexo 静态站点生成与 NexT 响应式主题</li>
        <li>文章校验、RSS、站点地图和全文搜索</li>
      </ul>
      <div class="project-tags">
        <span>Hexo</span><span>NexT</span><span>GitHub Actions</span><span>Markdown</span>
      </div>
      <div class="project-links">
        <a href="/" class="project-primary-link">在线演示</a>
        <a href="https://github.com/MeetPerfect/MeetPerfect.github.io">查看源码</a>
      </div>
    </div>
  </section>

  <section class="project-card">
    <div class="project-preview project-preview-ai" aria-hidden="true">
      <div class="preview-window-bar"><span></span><span></span><span></span></div>
      <div class="preview-notes">
        <div class="preview-note">
          <b>2026-12-04</b>
          <span class="svc-anthropic">Anthropic</span>
          <span class="svc-openai">OpenAI</span>
        </div>
        <div class="preview-note">
          <b>2026-12-01</b>
          <span class="svc-openai">OpenAI</span>
        </div>
        <div class="preview-note">
          <b>2026-11-28</b>
          <span class="svc-anthropic">Anthropic</span>
          <span class="svc-openai">OpenAI</span>
        </div>
      </div>
    </div>
    <div class="project-card-body">
      <div class="project-card-header">
        <i class="fa-solid fa-robot" aria-hidden="true"></i>
        <span class="project-status">持续更新</span>
      </div>
      <h2>AI 技术学习笔记</h2>
      <p>自动抓取 Anthropic 与 OpenAI 官方技术博客，每 3 天整理一期 Markdown 笔记，提炼核心要点、技术关键词与工程启示。</p>
      <ul class="project-features">
        <li>双信源按发布时间倒序混排，每期附篇数与来源分布</li>
        <li>每篇包含内容要点、关键词与工程启示三个部分</li>
        <li>同步产出飞书云文档，方便移动端阅读</li>
      </ul>
      <div class="project-tags">
        <span>RSS</span><span>Markdown</span><span>自动化</span><span>飞书</span>
      </div>
      <div class="project-links">
        <a href="https://github.com/MeetPerfect/ai-learning-notes" class="project-primary-link">查看仓库</a>
        <a href="https://github.com/MeetPerfect/ai-learning-notes/tree/main/notes">浏览笔记</a>
      </div>
    </div>
  </section>

  <section class="project-card">
    <div class="project-preview project-preview-shortlink" aria-hidden="true">
      <div class="preview-window-bar"><span></span><span></span><span></span></div>
      <div class="preview-shortlink">
        <div><b>POST</b><span>/api/v1/links</span></div>
        <div><b>GET</b><span>/{code} &rarr; 302</span></div>
      </div>
    </div>
    <div class="project-card-body">
      <div class="project-card-header">
        <i class="fa-brands fa-golang" aria-hidden="true"></i>
        <span class="project-status">v1 已完成</span>
      </div>
      <h2>Go 短链接服务</h2>
      <p>使用 Go 标准库实现的轻量短链接服务，采用 Handler、Service、Store 分层设计，覆盖短链创建、跳转与统计。</p>
      <ul class="project-features">
        <li>支持随机或自定义短码、过期时间与点击统计</li>
        <li>包含并发安全内存存储、限流中间件与优雅退出</li>
        <li>零第三方依赖，提供单元测试与健康检查接口</li>
      </ul>
      <div class="project-tags">
        <span>Go</span><span>HTTP</span><span>REST API</span><span>并发安全</span>
      </div>
      <div class="project-links">
        <a href="https://github.com/MeetPerfect/go-shortlink" class="project-primary-link">查看仓库</a>
      </div>
    </div>
  </section>

  <section class="project-card">
    <div class="project-preview project-preview-ssm" aria-hidden="true">
      <div class="preview-window-bar"><span></span><span></span><span></span></div>
      <div class="preview-stack">
        <div>Controller</div>
        <div>Service</div>
        <div>Mapper / MyBatis</div>
        <div>MySQL</div>
      </div>
    </div>
    <div class="project-card-body">
      <div class="project-card-header">
        <i class="fa fa-leaf" aria-hidden="true"></i>
        <span class="project-status project-status-learning">学习中</span>
      </div>
      <h2>SSM 实战案例</h2>
      <p>围绕 Spring、Spring MVC 与 MyBatis 的注解整合、事务管理、接口设计和统一异常处理实践。</p>
      <ul class="project-features">
        <li>纯注解配置父子容器与数据源</li>
        <li>CRUD、统一返回、拦截器与全局异常处理</li>
      </ul>
      <div class="project-tags">
        <span>Spring</span><span>Spring MVC</span><span>MyBatis</span><span>MySQL</span>
      </div>
      <div class="project-links">
        <a href="/2025/10/02/ssm-integration/" class="project-primary-link">查看笔记</a>
        <a href="https://github.com/MeetPerfect">关注动态</a>
      </div>
    </div>
  </section>

  <section class="project-card">
    <div class="project-preview project-preview-java" aria-hidden="true">
      <div class="preview-window-bar"><span></span><span></span><span></span></div>
      <div class="preview-code">
        <b>Knowledge</b>
        <code>Java <span>基础</span></code>
        <code>Spring <span>进阶</span></code>
        <code>MyBatis <span>实践</span></code>
      </div>
    </div>
    <div class="project-card-body">
      <div class="project-card-header">
        <i class="fa fa-database" aria-hidden="true"></i>
        <span class="project-status project-status-planned">持续完善</span>
      </div>
      <h2>Java 后端笔记库</h2>
      <p>整理 Java 基础、集合、异常、事务、框架原理与开发经验，形成可检索、可复习的技术知识库。</p>
      <ul class="project-features">
        <li>按主题整理基础、框架与项目实践</li>
        <li>提供可直接复用的代码示例与排查清单</li>
      </ul>
      <div class="project-tags">
        <span>Java</span><span>Spring</span><span>MyBatis</span><span>SQL</span>
      </div>
      <div class="project-links">
        <a href="/categories/%E7%BC%96%E7%A8%8B%E7%AC%94%E8%AE%B0/" class="project-primary-link">浏览笔记</a>
        <a href="https://github.com/MeetPerfect">个人主页</a>
      </div>
    </div>
  </section>
</div>
