import "@servicenow/sdk/global";

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                        "cs0": {
                            "table": "sys_script_client",
                            "id": "38da05080dda41c2b9b4f3be9958698a"
                        },
                        "src_server_script_ts": {
                            "table": "sys_module",
                            "id": "422e3163eb92448da83465eba19e5f8f"
                        },
                        "br0": {
                            "table": "sys_script",
                            "id": "5fc2f88466ea44dd96ccf730160b534b"
                        },
                        "package_json": {
                            "table": "sys_module",
                            "id": "45fc26d1c5c7456eb7a759b863097dca"
                        }
                    };
                composite: [
                        {
                            "table": "sys_module",
                            "id": "f06beca74a544ed59d470b81d1cfad11",
                            "key": {
                                "module": "lodash.snakecase@4.1.1",
                                "file": "index.js"
                            }
                        },
                        {
                            "table": "sys_module",
                            "id": "28da30a373454827b9f53f9da7615f44",
                            "key": {
                                "module": "lodash.snakecase@4.1.1",
                                "file": "cyclonedx/bom.json"
                            }
                        },
                        {
                            "table": "sys_module",
                            "id": "cf76c142657140bdae875464f4f0ca9f",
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
