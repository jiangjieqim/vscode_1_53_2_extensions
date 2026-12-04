"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const vscode = require("vscode");
const notifications_1 = require("./notifications");
let D_PARAM;
let D_GLOBAL;
let D_DOC_TYPE;
let D_UPVALUE;
function createDecoration(key, config = undefined) {
    let color = vscode.workspace.getConfiguration("emmylua").get(key);
    config = config || {};
    if (typeof (color) === 'string') {
        config.light = { color: color };
        config.dark = { color: color };
    }
    return vscode.window.createTextEditorDecorationType(config);
}
function updateDecorations() {
    D_PARAM = createDecoration("colors.parameter");
    D_GLOBAL = createDecoration("colors.global");
    D_DOC_TYPE = createDecoration("colors.doc_type");
    D_UPVALUE = createDecoration("", { textDecoration: "underline" });
}
function onDidChangeConfiguration(client) {
    updateDecorations();
}
exports.onDidChangeConfiguration = onDidChangeConfiguration;
let timeoutToReqAnn;
function requestAnnotators(editor, client) {
    clearTimeout(timeoutToReqAnn);
    timeoutToReqAnn = setTimeout(() => {
        requestAnnotatorsImpl(editor, client);
    }, 150);
}
exports.requestAnnotators = requestAnnotators;
function requestAnnotatorsImpl(editor, client) {
    if (!D_PARAM) {
        updateDecorations();
    }
    let params = { uri: editor.document.uri.toString() };
    client.sendRequest("emmy/annotator", params).then(list => {
        let map = new Map();
        map.set(notifications_1.AnnotatorType.DocType, []);
        map.set(notifications_1.AnnotatorType.Param, []);
        map.set(notifications_1.AnnotatorType.Global, []);
        map.set(notifications_1.AnnotatorType.Upvalue, []);
        list.forEach(data => {
            let uri = vscode.Uri.parse(data.uri);
            vscode.window.visibleTextEditors.forEach((editor) => {
                let docUri = editor.document.uri;
                if (uri.path.toLowerCase() === docUri.path.toLowerCase()) {
                    var list = map.get(data.type);
                    if (list === undefined) {
                        list = data.ranges;
                    }
                    else {
                        list = list.concat(data.ranges);
                    }
                    map.set(data.type, list);
                }
            });
        });
        map.forEach((v, k) => {
            updateAnnotators(editor, k, v);
        });
    });
}
function updateAnnotators(editor, type, ranges) {
    switch (type) {
        case notifications_1.AnnotatorType.Param:
            editor.setDecorations(D_PARAM, ranges);
            break;
        case notifications_1.AnnotatorType.Global:
            editor.setDecorations(D_GLOBAL, ranges);
            break;
        case notifications_1.AnnotatorType.DocType:
            editor.setDecorations(D_DOC_TYPE, ranges);
            break;
        case notifications_1.AnnotatorType.Upvalue:
            editor.setDecorations(D_UPVALUE, ranges);
            break;
    }
}
//# sourceMappingURL=annotator.js.map