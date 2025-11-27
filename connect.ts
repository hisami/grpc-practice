import type { ConnectRouter } from "@connectrpc/connect";
import { type AddRequest, CalculatorService } from "./gen/calc/v1/calc_pb";

export default (router: ConnectRouter) =>
	router.service(CalculatorService, {
		add(req: AddRequest, context) {
			return {
				result: req.a + req.b + req.c,
			};
		},
	});
