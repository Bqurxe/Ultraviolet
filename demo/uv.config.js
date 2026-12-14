self.__uv$config = {
	prefix: "/Ultraviolet/service/",
	encodeUrl: Ultraviolet.codec.xor.encode,
	decodeUrl: Ultraviolet.codec.xor.decode,
	handler: "/Ultraviolet/uv/uv.handler.js",
	client: "/Ultraviolet/uv/uv.client.js",
	bundle: "/Ultraviolet/uv/uv.bundle.js",
	config: "/Ultraviolet/uv/uv.config.js",
	sw: "/Ultraviolet/uv/uv.sw.js",
};
