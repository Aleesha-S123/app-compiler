import json
import time

from backend.compiler_pipeline import run_pipeline


def run_evaluation():

    with open("datasets/test_prompts.json", "r") as file:
        prompts = json.load(file)

    results = []

    success_count = 0
    total_repairs = 0
    total_latency = 0

    for item in prompts:

        start = time.time()

        result = run_pipeline(item["prompt"])

        latency = round(time.time() - start, 3)

        success = result["status"] == "success"

        if success:
            success_count += 1

        total_repairs += result["metrics"]["repair_count"]
        total_latency += latency

        results.append(
            {
                "type": item["type"],
                "prompt": item["prompt"],
                "status": result["status"],
                "repair_count": result["metrics"]["repair_count"],
                "validation_error_count": result["metrics"]["validation_error_count"],
                "latency_seconds": latency
            }
        )

    metrics = {
        "total_tests": len(prompts),
        "success_rate": round(success_count / len(prompts), 2),
        "total_repairs": total_repairs,
        "average_latency_seconds": round(total_latency / len(prompts), 3),
        "results": results
    }

    with open("metrics/evaluation_results.json", "w") as file:
        json.dump(metrics, file, indent=4)

    return metrics