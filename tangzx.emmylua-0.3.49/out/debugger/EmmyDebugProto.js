"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// describe debugger proto
var MessageCMD;
(function (MessageCMD) {
    MessageCMD[MessageCMD["Unknown"] = 0] = "Unknown";
    MessageCMD[MessageCMD["InitReq"] = 1] = "InitReq";
    MessageCMD[MessageCMD["InitRsp"] = 2] = "InitRsp";
    MessageCMD[MessageCMD["ReadyReq"] = 3] = "ReadyReq";
    MessageCMD[MessageCMD["ReadyRsp"] = 4] = "ReadyRsp";
    MessageCMD[MessageCMD["AddBreakPointReq"] = 5] = "AddBreakPointReq";
    MessageCMD[MessageCMD["AddBreakPointRsp"] = 6] = "AddBreakPointRsp";
    MessageCMD[MessageCMD["RemoveBreakPointReq"] = 7] = "RemoveBreakPointReq";
    MessageCMD[MessageCMD["RemoveBreakPointRsp"] = 8] = "RemoveBreakPointRsp";
    MessageCMD[MessageCMD["ActionReq"] = 9] = "ActionReq";
    MessageCMD[MessageCMD["ActionRsp"] = 10] = "ActionRsp";
    MessageCMD[MessageCMD["EvalReq"] = 11] = "EvalReq";
    MessageCMD[MessageCMD["EvalRsp"] = 12] = "EvalRsp";
    // lua -> ide
    MessageCMD[MessageCMD["BreakNotify"] = 13] = "BreakNotify";
    MessageCMD[MessageCMD["AttachedNotify"] = 14] = "AttachedNotify";
    MessageCMD[MessageCMD["StartHookReq"] = 15] = "StartHookReq";
    MessageCMD[MessageCMD["StartHookRsp"] = 16] = "StartHookRsp";
    MessageCMD[MessageCMD["LogNotify"] = 17] = "LogNotify";
})(MessageCMD = exports.MessageCMD || (exports.MessageCMD = {}));
var ValueType;
(function (ValueType) {
    ValueType[ValueType["TNIL"] = 0] = "TNIL";
    ValueType[ValueType["TBOOLEAN"] = 1] = "TBOOLEAN";
    ValueType[ValueType["TLIGHTUSERDATA"] = 2] = "TLIGHTUSERDATA";
    ValueType[ValueType["TNUMBER"] = 3] = "TNUMBER";
    ValueType[ValueType["TSTRING"] = 4] = "TSTRING";
    ValueType[ValueType["TTABLE"] = 5] = "TTABLE";
    ValueType[ValueType["TFUNCTION"] = 6] = "TFUNCTION";
    ValueType[ValueType["TUSERDATA"] = 7] = "TUSERDATA";
    ValueType[ValueType["TTHREAD"] = 8] = "TTHREAD";
    ValueType[ValueType["GROUP"] = 9] = "GROUP";
})(ValueType = exports.ValueType || (exports.ValueType = {}));
var VariableNameType;
(function (VariableNameType) {
    VariableNameType[VariableNameType["NString"] = 0] = "NString";
    VariableNameType[VariableNameType["NNumber"] = 1] = "NNumber";
    VariableNameType[VariableNameType["NComplex"] = 2] = "NComplex";
})(VariableNameType = exports.VariableNameType || (exports.VariableNameType = {}));
var DebugAction;
(function (DebugAction) {
    DebugAction[DebugAction["Break"] = 0] = "Break";
    DebugAction[DebugAction["Continue"] = 1] = "Continue";
    DebugAction[DebugAction["StepOver"] = 2] = "StepOver";
    DebugAction[DebugAction["StepIn"] = 3] = "StepIn";
    DebugAction[DebugAction["StepOut"] = 4] = "StepOut";
    DebugAction[DebugAction["Stop"] = 5] = "Stop";
})(DebugAction = exports.DebugAction || (exports.DebugAction = {}));
//# sourceMappingURL=EmmyDebugProto.js.map