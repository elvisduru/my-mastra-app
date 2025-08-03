import { mastra } from "./mastra";

type WorkflowName = "contentWorkflow" | "aiContentWorkflow";

async function runWorkflow(workflowName: WorkflowName) {
  console.log(`🚀 Running '${workflowName}' programmatically...\n`);

  try {
    // Get the workflow instance
    const workflow = mastra.getWorkflow(workflowName);

    if (!workflow) {
      throw new Error(`Workflow '${workflowName}' not found`);
    }

    // Create a run instance
    const run = await workflow.createRunAsync();

    // Execute with test data
    const result = await run.start({
      inputData: {
        content:
          "Climate change is one of the most pressing challenges of our time, requiring immediate action from governments, businesses, and individuals worldwide.",
        type: "blog",
      },
    });

    if (result.status === "success") {
      const output = result.result as any;
      if (output.metadata) {
        console.log("✅ Success!");
        console.log("📊 Reading time:", output.metadata.readingTime, "minutes");
        console.log("🎯 Difficulty:", output.metadata.difficulty);
        console.log("📅 Processed at:", output.metadata.processedAt);
      }
      if (output.summary) {
        console.log("📝 Summary:", output.summary);
      }
      if (output.aiAnalysis) {
        console.log("🤖 AI Analysis:");
        console.log("   Score:", output.aiAnalysis.score);
        console.log("   Feedback:", output.aiAnalysis.feedback);
      }
    }
  } catch (error) {
    console.error("❌ Error:", (error as Error).message);
  }
}

// Run both workflows for demonstration
runWorkflow("contentWorkflow").then(() => runWorkflow("aiContentWorkflow"));
