import { describe, it } from "node:test";
import { strict as assert } from "node:assert";
import { AddRequestSchema, CalculatorService } from "./gen/calc/v1/calc_pb";
import type { ConnectRouter, ServiceImpl } from "@connectrpc/connect";
import routes from "./connect";
import { create } from "@bufbuild/protobuf";

describe("CalculatorService", () => {
	it("should add three numbers correctly", async () => {
		let capturedImpl: ServiceImpl<typeof CalculatorService> | undefined;

		const router = {
			service: (service: typeof CalculatorService, impl: ServiceImpl<typeof CalculatorService>) => {
				assert.equal(service, CalculatorService);
				capturedImpl = impl;
				return impl;
			},
		} as unknown as ConnectRouter;

		routes(router);

		assert.ok(capturedImpl);

		const request = create(AddRequestSchema, {
			a: 1,
			b: 2,
			c: 3,
		});

		const result = await capturedImpl.add(
			request,
			{} as any,
		);

		assert.equal(result.result, 6);
	});
});
