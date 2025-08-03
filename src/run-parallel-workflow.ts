import { mastra } from "./mastra";

async function runParallelAnalysisWorkflow() {
  console.log("🚀 Running 'parallelAnalysisWorkflow' programmatically...\n");

  try {
    const workflow = mastra.getWorkflow("parallelAnalysisWorkflow");
    if (!workflow) throw new Error("Workflow not found");

    const run = await workflow.createRunAsync();
    const result = await run.start({
      inputData: {
        content:
          "Mastra is an open-source AI agent framework that enables rapid development of intelligent workflows and automations.",
        type: "article",
      },
    });

    if (result.status === "success") {
      const output = result.result;
      console.log("✅ Success! Combined Results:");
      console.log(JSON.stringify(output, null, 2));
    } else {
      console.error("❌ Workflow did not complete successfully:", result.status);
    }
  } catch (error) {
    console.error("❌ Error:", (error as Error).message);
  }
}

runParallelAnalysisWorkflow();
