import type { ServiceImpl } from "@connectrpc/connect";
import type { CalculatorService } from "./gen/ts/calc/v1/calc_connect";

export const calcServiceImpl: ServiceImpl<typeof CalculatorService> = {
	add(req, ctx) {
		return {
			result: req.a + req.b,
		};
	},
};
