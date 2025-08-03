import { mastra } from "./mastra";

async function runConditionalWorkflow(input: { content: string; type: "article" | "blog" | "social" }) {
  console.log("\n🚀 Running 'conditionalWorkflow' with input:\n", input);

  try {
    const workflow = mastra.getWorkflow("conditionalWorkflow");
    if (!workflow) throw new Error("Workflow not found");

    const run = await workflow.createRunAsync();
    const result = await run.start({ inputData: input });

    if (result.status === "success") {
      const output = result.result;
      console.log("✅ Success! Output:");
      console.log(JSON.stringify(output, null, 2));
    } else {
      console.error("❌ Workflow did not complete successfully:", result.status);
    }
  } catch (error) {
    console.error("❌ Error:", (error as Error).message);
  }
}

// Test with short/simple content
runConditionalWorkflow({
  content: "Short and clear.",
  type: "article",
});

// Test with longer/complex content
runConditionalWorkflow({
  content:
    "This is a much longer article that contains a variety of words and sentences, designed to test the general processing branch of the workflow. It should trigger the more involved processing path.",
  type: "article",
});
