"use strict";
// Copyright (c) Microsoft Corporation.
// Licensed under the MIT license.
Object.defineProperty(exports, "__esModule", { value: true });
exports.deactivate = exports.activate = void 0;
const vscode = require("vscode");
const vscode_extension_telemetry_1 = require("vscode-extension-telemetry");
const dataInspectorView_1 = require("./dataInspectorView");
const { name, version, aiKey } = require("./../../package.json");
const hexEditorProvider_1 = require("./hexEditorProvider");
const util_1 = require("./util");
// Telemetry information
const extensionID = `vscode-${name}`;
let telemetryReporter;
function activate(context) {
    // Register the data inspector as a separate view on the side
    const dataInspectorProvider = new dataInspectorView_1.DataInspectorView(context.extensionUri);
    context.subscriptions.push(vscode.window.registerWebviewViewProvider(dataInspectorView_1.DataInspectorView.viewType, dataInspectorProvider));
    telemetryReporter = new vscode_extension_telemetry_1.default(extensionID, version, aiKey);
    const openWithCommand = vscode.commands.registerTextEditorCommand("hexEditor.openFile", (textEditor) => {
        vscode.commands.executeCommand("vscode.openWith", textEditor.document.uri, "hexEditor.hexedit");
    });
    const goToOffsetCommand = vscode.commands.registerCommand("hexEditor.goToOffset", async () => {
        const offset = await util_1.openOffsetInput();
        // Notify the current webview that the user wants to go to a specific offset
        if (offset && hexEditorProvider_1.HexEditorProvider.currentWebview) {
            hexEditorProvider_1.HexEditorProvider.currentWebview.postMessage({ type: "goToOffset", body: { offset } });
        }
    });
    context.subscriptions.push(goToOffsetCommand);
    context.subscriptions.push(openWithCommand);
    context.subscriptions.push(telemetryReporter);
    context.subscriptions.push(hexEditorProvider_1.HexEditorProvider.register(context, telemetryReporter, dataInspectorProvider));
}
exports.activate = activate;
function deactivate() {
    telemetryReporter.dispose();
}
exports.deactivate = deactivate;
//# sourceMappingURL=extension.js.map