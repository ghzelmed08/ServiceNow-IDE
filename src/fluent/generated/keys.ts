import "@servicenow/sdk/global";

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                        "cs0": {
                            "table": "sys_script_client",
                            "id": "a0b13527fa7f4dcab93a3bd0ffc5bfe3"
                        },
                        "src_server_script_ts": {
                            "table": "sys_module",
                            "id": "513860b556204009a8523558a477e09d"
                        },
                        "br0": {
                            "table": "sys_script",
                            "id": "9c0b5e75d75548b5b57a03468f681aa2"
                        },
                        "package_json": {
                            "table": "sys_module",
                            "id": "ade0f36a75234999afdc778e25998930"
                        }
                    };
                composite: [
                        {
                            "table": "sys_module",
                            "id": "48c36a00ee60469a86b2f9276eefb02e",
                            "key": {
                                "module": "lodash.snakecase@4.1.1",
                                "file": "index.js"
                            }
                        },
                        {
                            "table": "sys_module",
                            "id": "48b0bc692541490bb0b3e9eb688a759e",
                            "key": {
                                "module": "lodash.snakecase@4.1.1",
                                "file": "cyclonedx/bom.json"
                            }
                        },
                        {
                            "table": "sys_module",
                            "id": "ea3a5587aaaf41d48467fc374c82116c",
                            "key": {
                                "module": "lodash.snakecase@4.1.1",
                                "file": "package.json"
                            }
                        }
                    ];
            }
        }
    }
}
