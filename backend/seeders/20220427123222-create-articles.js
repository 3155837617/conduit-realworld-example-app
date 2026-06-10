"use strict";

const { User } = require("../models");

module.exports = {
  async up(queryInterface, Sequelize) {
    // First remove all existing articles
    await queryInterface.bulkDelete("Articles", null, {});

    const users = await User.findAll();
    if (users.length === 0) {
      console.warn("No users found, skipping article seeding.");
      return;
    }

    const articles = [
      {
        slug: "ru-he-gao-xiao-shi-yong-ai-zhu-shou-ti-gao-kai-fa-xiao-lu",
        title: "如何高效使用 AI 助手提高开发效率",
        description:
          "探索 AI 辅助编程的最佳实践，从代码生成到调试优化，让你的开发工作流更智能。",
        body:
          "近年来，AI 编程助手已经从一个新鲜的概念变成了开发者日常工作中不可或缺的工具。理解 AI 的能力边界是高效使用的第一步。\n\nAI 可以快速生成样板代码、编写测试用例、解释复杂逻辑，但在需要深度领域知识或创造性架构设计时，仍需要人类的判断。最佳实践是将大任务拆解为小步骤，让 AI 逐步完成每个子任务。\n\n与 AI 沟通的质量直接决定了输出质量。实用技巧包括：明确上下文、指定语言和框架、给出示例、迭代优化。AI 特别善长将一种编程范式转换为另一种，例如将回调风格的代码改为 async/await。\n\n虽然 AI 助手很强大，但仍需保持警惕。AI 生成的代码可能存在安全漏洞或逻辑错误，特别是在处理认证、加密、输入验证等安全敏感领域时。始终将 AI 视为协作伙伴而非替代品，保持代码审查的习惯。",
        userId: users[0].id,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        slug: "building-scalable-rest-apis-with-nodejs-and-express",
        title: "Building Scalable REST APIs with Node.js and Express",
        description:
          "A comprehensive guide to designing, building, and deploying RESTful APIs that can handle millions of requests.",
        body:
          "Building a scalable REST API requires careful planning from the very beginning. In this article, we will explore the key principles and practical techniques for creating APIs that can grow with your user base.\n\n" +
          "Project structure matters. How you organize your code has a direct impact on maintainability and scalability. A well-structured project makes it easy to add new features, debug issues, and onboard new team members. Consider separating your application into distinct layers: Routes define endpoints and HTTP methods, Controllers handle request/response logic, Services implement business logic, Models define data structures, and Middleware handles cross-cutting concerns like authentication and logging.\n\n" +
          "Database performance is often the first bottleneck in API scalability. Proper indexing is critical for read performance. Use EXPLAIN to understand how your queries are executed. Connection pooling helps reuse database connections and reduce overhead. Use eager loading to avoid N+1 query problems and select only the columns you need.\n\n" +
          "Caching is essential for reducing database load. Implement a multi-layered caching strategy with in-memory caching using Redis, HTTP caching with ETags, and CDN caching at the edge. A robust API gracefully handles errors with a centralized error handling middleware.\n\n" +
          "As your API grows, implement rate limiting to protect from abuse. Use API keys or JWT tokens for authentication. Always validate and sanitize user input to prevent injection attacks. Containerize your application using Docker and use orchestration tools like Kubernetes for scaling.\n\n" +
          "Remember, scalability is not a feature you add at the end. It is a mindset that should influence every architectural decision from day one.",
        userId: users[1].id,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        slug: "modern-frontend-testing-strategies-from-unit-to-e2e",
        title: "Modern Frontend Testing Strategies: From Unit to E2E",
        description:
          "Learn how to build a comprehensive testing strategy for your frontend applications using modern tools and best practices.",
        body:
          "Testing frontend applications has evolved dramatically over the past few years. The tools and strategies available today make it easier than ever to build reliable, bug-free user interfaces.\n\n" +
          "The Testing Trophy model emphasizes integration tests as the primary strategy, supplemented by unit tests and end-to-end tests. Unit tests verify individual functions in isolation and are ideal for pure functions and utility code. Integration tests verify that different parts work together and are the sweet spot of frontend testing.\n\n" +
          "Tools like React Testing Library and Vitest make it straightforward to render components, simulate user interactions, and verify expected outcomes. The key principle is to test your application the way users use it.\n\n" +
          "E2E tests simulate real user workflows by controlling a browser. Modern tools like Playwright and Cypress provide automatic waiting, network interception, visual testing, and cross-browser support. Focus E2E tests on critical user journeys like registration, content creation, and checkout flows.\n\n" +
          "A testing strategy is only useful if developers actually run the tests. Avoid flaky tests by using data-testid attributes, avoiding implementation details, using realistic data, and running in consistent CI environments. Optimize speed with watch mode, mocking network requests with MSW, and test parallelization.\n\n" +
          "A well-rounded testing strategy combines multiple approaches. Start with integration tests, add unit tests for complex logic, and layer E2E tests on top for critical journeys. The goal is not 100% code coverage but confident deployments.",
        userId: users[2].id,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ];

    await queryInterface.bulkInsert("Articles", articles, {});
    console.log("Seeded " + articles.length + " articles with rich content.");

    // Seed tags for the articles
    const tagNames = [
      "AI", "开发效率", "JavaScript", "Node.js", "API", "Testing", "前端",
    ];
    const tags = tagNames.map((name) => ({ name }));
    await queryInterface.bulkInsert("Tags", tags, {});
    console.log("Seeded " + tags.length + " tags.");

    // Look up article IDs by slug
    const slugList = articles.map((a) => `'${a.slug}'`).join(", ");
    const [seededArticles] = await queryInterface.sequelize.query(
      `SELECT id, slug FROM "Articles" WHERE slug IN (${slugList})`,
    );
    const articleById = {};
    for (const row of seededArticles) {
      articleById[row.slug] = row.id;
    }

    // Tag-article associations
    const tagList = [
      { tagName: "AI", slug: "ru-he-gao-xiao-shi-yong-ai-zhu-shou-ti-gao-kai-fa-xiao-lu" },
      { tagName: "开发效率", slug: "ru-he-gao-xiao-shi-yong-ai-zhu-shou-ti-gao-kai-fa-xiao-lu" },
      { tagName: "JavaScript", slug: "ru-he-gao-xiao-shi-yong-ai-zhu-shou-ti-gao-kai-fa-xiao-lu" },
      { tagName: "Node.js", slug: "building-scalable-rest-apis-with-nodejs-and-express" },
      { tagName: "API", slug: "building-scalable-rest-apis-with-nodejs-and-express" },
      { tagName: "JavaScript", slug: "building-scalable-rest-apis-with-nodejs-and-express" },
      { tagName: "Testing", slug: "modern-frontend-testing-strategies-from-unit-to-e2e" },
      { tagName: "前端", slug: "modern-frontend-testing-strategies-from-unit-to-e2e" },
      { tagName: "JavaScript", slug: "modern-frontend-testing-strategies-from-unit-to-e2e" },
    ];

    const tagListRows = tagList.map((t) => ({
      tagName: t.tagName,
      articleId: articleById[t.slug],
    }));
    await queryInterface.bulkInsert("TagList", tagListRows, {});
    console.log("Seeded " + tagListRows.length + " tag-article associations.");
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete("TagList", null, {});
    await queryInterface.bulkDelete("Tags", null, {});
    await queryInterface.bulkDelete("Articles", null, {});
  },
};
