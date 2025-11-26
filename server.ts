import type { ConnectRouter } from "@connectrpc/connect";
import { fastifyConnectPlugin } from "@connectrpc/connect-fastify";
import fastify from "fastify";
import { calcServiceImpl } from "./calc-service";
import type { CalculatorService } from "./gen/ts/calc/v1/calc_connect";

async function main() {
	const server = fastify({ http2: true });

	// サービス定義と実装を紐づける
	const routes = (router: ConnectRouter) => {
		router.service(CalculatorService, calcServiceImpl);
	};

	await server.register(fastifyConnectPlugin, { routes });

	// サーバの起動
	await server.listen({ host: "localhost", port: 8080 });
	console.log("server is listening at", server.addresses());
}

main();
