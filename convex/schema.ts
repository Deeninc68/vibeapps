import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  users: defineTable({
    clerkId: v.string(),
    username: v.string(),
    avatarUrl: v.optional(v.string()),
    bio: v.optional(v.string()),
    isAdmin: v.optional(v.boolean()),
  })
    .index("by_clerkId", ["clerkId"])
    .index("by_username", ["username"]),

  projects: defineTable({
    name: v.string(),
    slug: v.string(),
    shortDescription: v.string(),
    description: v.string(),
    type: v.union(
      v.literal("app"),
      v.literal("tool"),
      v.literal("database"),
      v.literal("mcp-server")
    ),
    tags: v.array(v.string()),
    logoUrl: v.optional(v.string()),
    githubUrl: v.optional(v.string()),
    docsUrl: v.optional(v.string()),
    demoUrl: v.optional(v.string()),
    status: v.union(
      v.literal("pending"),
      v.literal("approved"),
      v.literal("rejected")
    ),
    featured: v.optional(v.boolean()),
    source: v.union(v.literal("user"), v.literal("mcp-indexer")),
    submitterId: v.optional(v.id("users")),
    github: v.optional(
      v.object({
        owner: v.string(),
        repo: v.string(),
        stars: v.number(),
        forks: v.number(),
        language: v.string(),
        license: v.optional(v.string()),
        topics: v.array(v.string()),
        pushedAt: v.string(),
        lastSyncedAt: v.string(),
        readme: v.string(),
      })
    ),
    mcpMetadata: v.optional(
      v.object({
        name: v.string(),
        version: v.optional(v.string()),
        description: v.optional(v.string()),
        endpoint: v.optional(v.string()),
        transport: v.optional(v.string()),
        protocolVersion: v.optional(v.string()),
        authRequired: v.optional(v.boolean()),
        tools: v.optional(v.array(v.string())),
        resources: v.optional(v.array(v.string())),
        capabilities: v.optional(v.array(v.string())),
      })
    ),
    autoIndexedAt: v.optional(v.string()),
  })
    .index("by_slug", ["slug"])
    .index("by_status", ["status"])
    .index("by_type", ["type"])
    .index("by_submitterId", ["submitterId"]),

  likes: defineTable({
    projectId: v.id("projects"),
    userId: v.id("users"),
  })
    .index("by_projectId", ["projectId"])
    .index("by_userId", ["userId"])
    .index("by_projectId_userId", ["projectId", "userId"]),
});