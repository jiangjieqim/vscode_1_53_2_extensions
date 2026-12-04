'use strict';
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : new P(function (resolve) { resolve(result.value); }).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
const vscode = require("vscode");
const path = require("path");
const net = require("net");
const process = require("process");
const Annotator = require("./annotator");
const cp = require("child_process");
const findJava_1 = require("./findJava");
const vscode_languageclient_1 = require("vscode-languageclient");
const lua_fmt_1 = require("lua-fmt");
const languageConfiguration_1 = require("./languageConfiguration");
const EmmyDebuggerProvider_1 = require("./debugger/EmmyDebuggerProvider");
const emmyConfigWatcher_1 = require("./emmyConfigWatcher");
const EmmyAttachDebuggerProvider_1 = require("./debugger/EmmyAttachDebuggerProvider");
const LANGUAGE_ID = 'lua'; //EmmyLua
var DEBUG_MODE = false;
let client;
let activeEditor;
let progressBar;
let javaExecutablePath;
let configWatcher;
function activate(context) {
    console.log("emmy lua actived!");
    DEBUG_MODE = process.env['EMMY_DEV'] === "true";
    exports.savedContext = context;
    progressBar = vscode.window.createStatusBarItem(vscode.StatusBarAlignment.Left);
    javaExecutablePath = findJava_1.default();
    exports.savedContext.subscriptions.push(vscode.workspace.onDidChangeConfiguration(onDidChangeConfiguration, null, exports.savedContext.subscriptions));
    exports.savedContext.subscriptions.push(vscode.workspace.onDidChangeTextDocument(onDidChangeTextDocument, null, exports.savedContext.subscriptions));
    exports.savedContext.subscriptions.push(vscode.window.onDidChangeActiveTextEditor(onDidChangeActiveTextEditor, null, exports.savedContext.subscriptions));
    exports.savedContext.subscriptions.push(vscode.commands.registerCommand("emmy.restartServer", restartServer));
    exports.savedContext.subscriptions.push(vscode.commands.registerCommand("emmy.showReferences", showReferences));
    exports.savedContext.subscriptions.push(vscode.commands.registerCommand("emmy.insertEmmyDebugCode", insertEmmyDebugCode));
    exports.savedContext.subscriptions.push(vscode.languages.registerDocumentFormattingEditProvider({ scheme: "file", language: LANGUAGE_ID }, {
        provideDocumentFormattingEdits(document, position, token) {
            return [new vscode.TextEdit(new vscode.Range(0, 0, document.lineCount, 0), lua_fmt_1.formatText(document.getText()))];
        }
    }));
    exports.savedContext.subscriptions.push(vscode.languages.setLanguageConfiguration("lua", new languageConfiguration_1.LuaLanguageConfiguration()));
    configWatcher = new emmyConfigWatcher_1.EmmyConfigWatcher();
    configWatcher.onConfigUpdate(onConfigUpdate);
    exports.savedContext.subscriptions.push(configWatcher);
    startServer();
    registerDebuggers();
}
exports.activate = activate;
function registerDebuggers() {
    const emmyProvider = new EmmyDebuggerProvider_1.EmmyDebuggerProvider('emmylua_new', exports.savedContext);
    exports.savedContext.subscriptions.push(vscode.debug.registerDebugConfigurationProvider("emmylua_new", emmyProvider));
    exports.savedContext.subscriptions.push(emmyProvider);
    const emmyAttachProvider = new EmmyAttachDebuggerProvider_1.EmmyAttachDebuggerProvider('emmylua_attach', exports.savedContext);
    exports.savedContext.subscriptions.push(vscode.debug.registerDebugConfigurationProvider('emmylua_attach', emmyAttachProvider));
    exports.savedContext.subscriptions.push(emmyAttachProvider);
}
function onDidChangeTextDocument(event) {
    if (activeEditor && activeEditor.document === event.document && activeEditor.document.languageId === LANGUAGE_ID) {
        Annotator.requestAnnotators(activeEditor, client);
    }
}
function onDidChangeActiveTextEditor(editor) {
    if (editor && editor.document.languageId === LANGUAGE_ID) {
        activeEditor = editor;
        Annotator.requestAnnotators(activeEditor, client);
    }
}
function deactivate() {
    stopServer();
}
exports.deactivate = deactivate;
function onDidChangeConfiguration(event) {
    let shouldRestart = false;
    let newJavaExecutablePath = findJava_1.default();
    if (newJavaExecutablePath !== javaExecutablePath) {
        javaExecutablePath = newJavaExecutablePath;
        shouldRestart = true;
    }
    Annotator.onDidChangeConfiguration(client);
    if (shouldRestart) {
        restartServer();
    }
}
function validateJava() {
    return __awaiter(this, void 0, void 0, function* () {
        const exePath = javaExecutablePath || "java";
        console.log('exe path : ' + exePath);
        return new Promise((resolve, reject) => {
            cp.exec(`"${exePath}" -version`, (e, stdout, stderr) => {
                let regexp = /(?:java|openjdk) version "((\d+)(\.(\d+).+?)?)"/g;
                if (stderr) {
                    let match = regexp.exec(stderr);
                    if (match) {
                        let major = parseInt(match[2]) || 0;
                        let minor = parseInt(match[4]) || 0;
                        // java 1.8+
                        if (major > 1 || (major === 1 && minor >= 8)) {
                            resolve();
                            return;
                        }
                        reject(`Unsupported Java version: ${match[1]}, please install Java 1.8 or above.`);
                        return;
                    }
                }
                reject("Can't find Java! Please install Java 1.8 or above and set JAVA_HOME environment variable.");
            });
        });
    });
}
function startServer() {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            if (!DEBUG_MODE) {
                yield validateJava();
            }
        }
        catch (error) {
            vscode.window.showErrorMessage(error, "Try again")
                .then(startServer);
            return;
        }
        doStartServer().then(() => {
            onDidChangeActiveTextEditor(vscode.window.activeTextEditor);
        })
            .catch(reson => {
            vscode.window.showErrorMessage(`Failed to start "EmmyLua" language server!\n${reson}`, "Try again")
                .then(startServer);
        });
    });
}
function doStartServer() {
    return __awaiter(this, void 0, void 0, function* () {
        const configFiles = yield configWatcher.watch();
        const clientOptions = {
            documentSelector: [{ scheme: 'file', language: LANGUAGE_ID }],
            synchronize: {
                configurationSection: ["emmylua", "files.associations"],
                fileEvents: [
                    vscode.workspace.createFileSystemWatcher("**/*.lua")
                ]
            },
            initializationOptions: {
                stdFolder: vscode.Uri.file(path.resolve(exports.savedContext.extensionPath, "res/std")).toString(),
                apiFolders: [],
                workspaceFolders: vscode.workspace.workspaceFolders ? vscode.workspace.workspaceFolders.map(f => f.uri.toString()) : null,
                client: 'vsc',
                configFiles: configFiles
            }
        };
        let serverOptions;
        if (DEBUG_MODE) {
            // The server is a started as a separate app and listens on port 5007
            const connectionInfo = {
                port: 5007
            };
            serverOptions = () => {
                // Connect to language server via socket
                let socket = net.connect(connectionInfo);
                let result = {
                    writer: socket,
                    reader: socket
                };
                socket.on("close", () => {
                    console.log("client connect error!");
                });
                return Promise.resolve(result);
            };
        }
        else {
            const cp = path.resolve(exports.savedContext.extensionPath, "server", "*");
            const exePath = javaExecutablePath || "java";
            serverOptions = {
                command: exePath,
                args: ["-cp", cp, "com.tang.vscode.MainKt", "-XX:+UseConcMarkSweepGC"]
            };
        }
        client = new vscode_languageclient_1.LanguageClient(LANGUAGE_ID, "EmmyLua plugin for vscode.", serverOptions, clientOptions);
        exports.savedContext.subscriptions.push(client.start());
        yield client.onReady();
        console.log("client ready");
        client.onNotification("emmy/progressReport", (d) => {
            progressBar.show();
            progressBar.text = d.text;
            if (d.percent >= 1) {
                setTimeout(() => {
                    progressBar.hide();
                }, 3000);
            }
        });
    });
}
function restartServer() {
    if (!client) {
        startServer();
    }
    else {
        client.stop().then(startServer);
    }
}
function showReferences(uri, pos) {
    const u = vscode.Uri.parse(uri);
    const p = new vscode.Position(pos.line, pos.character);
    vscode.commands.executeCommand("vscode.executeReferenceProvider", u, p).then(locations => {
        vscode.commands.executeCommand("editor.action.showReferences", u, p, locations);
    });
}
function stopServer() {
    if (client) {
        client.stop();
    }
}
function onConfigUpdate(e) {
    if (client) {
        client.sendRequest('emmy/updateConfig', e);
    }
}
function insertEmmyDebugCode() {
    return __awaiter(this, void 0, void 0, function* () {
        const activeEditor = vscode.window.activeTextEditor;
        if (!activeEditor) {
            return;
        }
        const document = activeEditor.document;
        if (document.languageId !== 'lua') {
            return;
        }
        let dllPath = '';
        const isWindows = process.platform === 'win32';
        const isMac = process.platform === 'darwin';
        const isLinux = process.platform === 'linux';
        if (isWindows) {
            const arch = yield vscode.window.showQuickPick(['x64', 'x86']);
            if (!arch) {
                return;
            }
            dllPath = path.join(exports.savedContext.extensionPath, `debugger/emmy/windows/${arch}/?.dll`);
        }
        else if (isMac) {
            dllPath = path.join(exports.savedContext.extensionPath, `debugger/emmy/mac/emmy_core.dylib`);
        }
        else if (isLinux) {
            dllPath = path.join(exports.savedContext.extensionPath, `debugger/emmy/linux/emmy_core.so`);
        }
        const host = 'localhost';
        const port = 9966;
        const ins = new vscode.SnippetString();
        ins.appendText(`package.cpath = package.cpath .. ";${dllPath.replace(/\\/g, '/')}"\n`);
        ins.appendText(`local dbg = require("emmy_core")\n`);
        ins.appendText(`dbg.tcpListen("${host}", ${port})`);
        activeEditor.insertSnippet(ins);
    });
}
//# sourceMappingURL=extension.js.map