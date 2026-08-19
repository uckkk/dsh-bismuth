import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "铋元素";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "element_info",
    description: "返回元素 Bismuth（铋，Bi）的原子序数、原子量与类别。",
    parameters: {},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => ({ output: { name: "Bismuth（铋）", symbol: "Bi", atomic_number: 83, atomic_mass: 208.98, category: "贫金属" } }))(args),
  }));
}

export { apply, inject, name };
